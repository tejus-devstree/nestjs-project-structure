import { CreateUserDto } from "@common/dtos/request/create-user.dto";
import { UpdateUserDto } from "@common/dtos/response/update-user.dto";
import { UserQueryDto } from "@common/dtos/response/user-query.dto";
import { User } from "@common/modules/database/entities/users/user.entity";
import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import * as bcrypt from "bcrypt";
import { Repository } from "typeorm";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async findAll(queryDto: UserQueryDto) {
    const { page = 1, limit = 10, search, role, sortBy = "createdAt", sortOrder = "DESC", pagination, isActive } = queryDto;

    const isPaginationEnabled = pagination === undefined || pagination === true || pagination === "true";

    const queryBuilder = this.userRepository.createQueryBuilder("user").where("user.isDeleted = :isDeleted", { isDeleted: false });

    // Apply filters
    if (role) queryBuilder.andWhere("user.role = :role", { role });
    if (search) queryBuilder.andWhere("(user.fullName ILIKE :search OR user.email ILIKE :search OR user.phone ILIKE :search)", { search: `%${search}%` });
    if (isActive !== undefined) queryBuilder.andWhere("user.isActive = :isActive", { isActive });

    queryBuilder.orderBy(`user.${sortBy}`, sortOrder);

    if (isPaginationEnabled) {
      const skip = (page - 1) * limit;
      queryBuilder.skip(skip).take(limit);
    }

    const [data, totalCount] = await queryBuilder.getManyAndCount();

    if (!isPaginationEnabled) {
      return {
        data,
        metadata: { totalCount, page: 1, limit: totalCount, totalPages: 1 },
      };
    }

    return {
      data,
      metadata: { totalCount, page, limit, totalPages: Math.ceil(totalCount / limit) },
    };
  }

  async findOne(id: string, withRelations: boolean = false): Promise<User> {
    if (withRelations) {
      const user = await this.userRepository.findOne({ where: { id, isDeleted: false }, relations: ["devices", "sessions"] });
      if (!user) throw new NotFoundException(`User with ID ${id} not found`);
      return user;
    }

    const user = await this.userRepository.findOne({ where: { id, isDeleted: false } });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email, isDeleted: false } });
  }

  async create(createUserDto: CreateUserDto, createdBy?: string): Promise<User> {
    const existingUser = await this.userRepository.findOne({ where: { email: createUserDto.email } });

    if (existingUser) throw new ConflictException("Email already exists");

    const passwordHash = await this.hashPassword(createUserDto.password);

    const user = this.userRepository.create({
      email: createUserDto.email,
      passwordHash,
      fullName: createUserDto.fullName,
      phone: createUserDto.phone,
      role: createUserDto.role,
      isActive: createUserDto.isActive ?? true,
      createdBy: createdBy || null,
      lastUpdatedBy: createdBy || null,
    });

    return this.userRepository.save(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto, updatedBy?: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id, isDeleted: false } });

    if (!user) throw new NotFoundException(`User with ID ${id} not found`);

    // Check if email is being updated and already exists
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.userRepository.findOne({ where: { email: updateUserDto.email } });
      if (existingUser) throw new ConflictException("Email already exists");
    }

    // Hash password if provided
    let passwordHash: string | undefined;
    if (updateUserDto.password) passwordHash = await this.hashPassword(updateUserDto.password);

    // Update user
    Object.assign(user, {
      ...(updateUserDto.email && { email: updateUserDto.email }),
      ...(passwordHash && { passwordHash }),
      ...(updateUserDto.fullName && { fullName: updateUserDto.fullName }),
      ...(updateUserDto.phone !== undefined && { phone: updateUserDto.phone }),
      ...(updateUserDto.role && { role: updateUserDto.role }),
      ...(updateUserDto.isActive !== undefined && { isActive: updateUserDto.isActive }),
      lastUpdatedBy: updatedBy || null,
    });

    return this.userRepository.save(user);
  }

  /**
   * Soft delete user
   */
  async remove(id: string, deletedBy?: string): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id, isDeleted: false } });

    if (!user) throw new NotFoundException(`User with ID ${id} not found`);

    user.isDeleted = true;
    user.deletedAt = new Date();
    user.lastUpdatedBy = deletedBy || null;

    await this.userRepository.save(user);
  }
}
