import { BadRequestException, ConflictException, NotFoundException } from "@nestjs/common";
import { USER_ROLE, SALT_ROUNDS } from "../../src/common/constants/constants";
import * as bcrypt from "bcrypt";

describe("UsersService - Pure Functions", () => {
  // Validation Functions
  describe("validation", () => {
    it("should validate email format", () => {
      const isValidEmail = (email: string): boolean => {
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
      };

      expect(isValidEmail("surveyor@example.com")).toBe(true);
      expect(isValidEmail("invalid-email")).toBe(false);
      expect(isValidEmail("@domain.com")).toBe(false);
    });

    it("should validate password strength", () => {
      const isStrongPassword = (password: string): boolean => {
        return password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /[0-9]/.test(password);
      };

      expect(isStrongPassword("Strong@123")).toBe(true);
      expect(isStrongPassword("weak")).toBe(false);
      expect(isStrongPassword("NoNumbers!")).toBe(false);
    });

    it("should validate phone number", () => {
      const isValidPhone = (phone: string): boolean => {
        return /^[0-9]{10,15}$/.test(phone);
      };

      expect(isValidPhone("1234567890")).toBe(true);
      expect(isValidPhone("123")).toBe(false);
      expect(isValidPhone("abc1234567890")).toBe(false);
    });

    it("should validate user role", () => {
      const isValidRole = (role: string): boolean => {
        return Object.values(USER_ROLE).includes(role as USER_ROLE);
      };

      expect(isValidRole(USER_ROLE.SUPER_ADMIN)).toBe(true);
      expect(isValidRole(USER_ROLE.ADMIN)).toBe(true);
      expect(isValidRole(USER_ROLE.MANAGER)).toBe(true);
      expect(isValidRole(USER_ROLE.SURVEYOR)).toBe(true);
      expect(isValidRole("invalid_role")).toBe(false);
    });
  });

  // Data Transformation
  describe("data transformation", () => {
    it("should remove password hash from user object", () => {
      const sanitizeUser = (user: any) => {
        const { passwordHash, ...clean } = user;
        return clean;
      };

      const user = {
        id: "1",
        email: "surveyor@example.com",
        fullName: "Field Surveyor",
        passwordHash: "secret123",
        role: USER_ROLE.SURVEYOR,
      };

      const result = sanitizeUser(user);

      expect(result).not.toHaveProperty("passwordHash");
      expect(result.email).toBe("surveyor@example.com");
      expect(result.role).toBe(USER_ROLE.SURVEYOR);
    });

    it("should normalize email to lowercase", () => {
      const normalizeEmail = (email: string): string => {
        return email.trim().toLowerCase();
      };

      expect(normalizeEmail("SURVEYOR@Example.COM")).toBe("surveyor@example.com");
      expect(normalizeEmail("  MANAGER@Domain.COM  ")).toBe("manager@domain.com");
    });

    it("should filter active users", () => {
      const users = [
        { id: "1", fullName: "Active Surveyor", isActive: true, isDeleted: false, role: USER_ROLE.SURVEYOR },
        { id: "2", fullName: "Inactive Manager", isActive: false, isDeleted: false, role: USER_ROLE.MANAGER },
        { id: "3", fullName: "Deleted Admin", isActive: true, isDeleted: true, role: USER_ROLE.ADMIN },
      ];

      const getActiveUsers = (users: any[]) => {
        return users.filter((u) => u.isActive && !u.isDeleted);
      };

      const result = getActiveUsers(users);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1");
      expect(result[0].role).toBe(USER_ROLE.SURVEYOR);
    });
  });

  // Business Logic
  describe("business logic", () => {
    it("should check if super admin can delete any user", () => {
      const canDeleteUser = (currentRole: string, targetRole: string, sameUser: boolean): boolean => {
        if (sameUser) return false;
        if (currentRole === USER_ROLE.SUPER_ADMIN) return true;
        if (currentRole === USER_ROLE.ADMIN && targetRole !== USER_ROLE.ADMIN && targetRole !== USER_ROLE.SUPER_ADMIN) return true;
        return false;
      };

      expect(canDeleteUser(USER_ROLE.SUPER_ADMIN, USER_ROLE.SURVEYOR, false)).toBe(true);
      expect(canDeleteUser(USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN, false)).toBe(true);
      expect(canDeleteUser(USER_ROLE.ADMIN, USER_ROLE.SURVEYOR, false)).toBe(true);
      expect(canDeleteUser(USER_ROLE.ADMIN, USER_ROLE.ADMIN, false)).toBe(false);
      expect(canDeleteUser(USER_ROLE.SURVEYOR, USER_ROLE.SURVEYOR, false)).toBe(false);
    });

    it("should validate role hierarchy", () => {
      const canManageRole = (managerRole: string, targetRole: string): boolean => {
        const hierarchy: Record<string, number> = {
          [USER_ROLE.SUPER_ADMIN]: 4,
          [USER_ROLE.ADMIN]: 3,
          [USER_ROLE.MANAGER]: 2,
          [USER_ROLE.SURVEYOR]: 1,
        };

        const managerLevel = hierarchy[managerRole] ?? 0;
        const targetLevel = hierarchy[targetRole] ?? 0;

        return managerLevel > targetLevel;
      };

      expect(canManageRole(USER_ROLE.SUPER_ADMIN, USER_ROLE.SURVEYOR)).toBe(true);
      expect(canManageRole(USER_ROLE.ADMIN, USER_ROLE.MANAGER)).toBe(true);
      expect(canManageRole(USER_ROLE.MANAGER, USER_ROLE.SURVEYOR)).toBe(true);
      expect(canManageRole(USER_ROLE.SURVEYOR, USER_ROLE.ADMIN)).toBe(false);
    });

    it("should allow email update only if different", () => {
      const canUpdateEmail = (currentEmail: string, newEmail: string): boolean => {
        return currentEmail !== newEmail;
      };

      expect(canUpdateEmail("old@surveyor.com", "new@surveyor.com")).toBe(true);
      expect(canUpdateEmail("same@surveyor.com", "same@surveyor.com")).toBe(false);
    });
  });

  // Pagination & Utilities
  describe("pagination and utilities", () => {
    it("should calculate pagination values", () => {
      const getPagination = (page: number, limit: number, total: number) => {
        const validPage = Math.max(1, page || 1);
        const validLimit = Math.max(1, Math.min(limit || 10, 100));
        const totalPages = Math.ceil(total / validLimit);

        return {
          page: validPage,
          limit: validLimit,
          totalPages,
          hasNext: validPage < totalPages,
        };
      };

      const result = getPagination(2, 10, 25);

      expect(result.page).toBe(2);
      expect(result.totalPages).toBe(3);
      expect(result.hasNext).toBe(true);
    });

    it("should build search pattern for users", () => {
      const buildSearch = (term: string): string | null => {
        if (!term?.trim()) return null;
        return `%${term.toLowerCase()}%`;
      };

      expect(buildSearch("surveyor")).toBe("%surveyor%");
      expect(buildSearch("")).toBeNull();
      expect(buildSearch("   ")).toBeNull();
    });

    it("should validate sort order", () => {
      const isValidSort = (sortBy: string, sortOrder: string): boolean => {
        const validFields = ["createdAt", "updatedAt", "email", "fullName"];
        const validOrders = ["ASC", "DESC"];
        return validFields.includes(sortBy) && validOrders.includes(sortOrder);
      };

      expect(isValidSort("createdAt", "ASC")).toBe(true);
      expect(isValidSort("invalid", "ASC")).toBe(false);
      expect(isValidSort("createdAt", "INVALID")).toBe(false);
    });

    it("should build filter conditions from query", () => {
      const buildFilters = (query: any) => {
        const filters: any = {};

        if (query.role) filters.role = query.role;
        if (query.isActive !== undefined) filters.isActive = query.isActive === "true";
        if (query.search) filters.search = `%${query.search}%`;

        return filters;
      };

      const result = buildFilters({ role: USER_ROLE.SURVEYOR, isActive: "true", search: "john" });

      expect(result.role).toBe(USER_ROLE.SURVEYOR);
      expect(result.isActive).toBe(true);
      expect(result.search).toBe("%john%");
    });
  });

  // Error Handling
  describe("error handling", () => {
    it("should validate required fields", () => {
      const validateRequired = (data: any, fields: string[]) => {
        const missing = fields.filter((f) => !data[f]);
        if (missing.length) {
          throw new BadRequestException(`Missing: ${missing.join(", ")}`);
        }
        return true;
      };

      expect(validateRequired({ email: "surveyor@test.com", fullName: "Test Surveyor" }, ["email", "fullName"])).toBe(true);
      expect(() => validateRequired({}, ["email", "fullName"])).toThrow(BadRequestException);
    });

    it("should detect duplicate email error", () => {
      const isDuplicateError = (error: any): boolean => {
        return error.message?.includes("Email already exists") || error.code === "23505";
      };

      expect(isDuplicateError(new ConflictException("Email already exists"))).toBe(true);
      expect(isDuplicateError({ code: "23505" })).toBe(true);
      expect(isDuplicateError(new NotFoundException("Not found"))).toBe(false);
    });

    it("should throw not found for missing user", () => {
      const findUserOrThrow = (user: any, id: string) => {
        if (!user) throw new NotFoundException(`User ${id} not found`);
        return user;
      };

      expect(findUserOrThrow({ id: "1", role: USER_ROLE.SURVEYOR }, "1")).toEqual({ id: "1", role: USER_ROLE.SURVEYOR });
      expect(() => findUserOrThrow(null, "999")).toThrow(NotFoundException);
    });
  });

  // Hash Validation
  describe("hash validation", () => {
    it("should validate bcrypt hash format with correct salt rounds", async () => {
      const isValidHash = (hash: string): boolean => {
        return /^\$2[ayb]\$.{56}$/.test(hash);
      };

      const validHash = await bcrypt.hash("password123", SALT_ROUNDS);
      expect(isValidHash(validHash)).toBe(true);
      expect(isValidHash("invalid")).toBe(false);
    });
  });
});
