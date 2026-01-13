import { USER_ROLE } from "@common/constants/constants";
import { AppDataSource } from "@common/modules/database/datasource";
import { User } from "@common/modules/database/entities/users/user.entity";
import * as bcrypt from "bcrypt";
import { config } from "dotenv";
import { DataSource } from "typeorm";

// Load environment variables
config();

/**
 * Seed script to create an admin user
 * Usage: pnpm run seed:admin
 */

interface AdminUserConfig {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role: USER_ROLE;
}

const ADMIN_USERS: AdminUserConfig[] = [
  {
    email: process.env.ADMIN_EMAIL || "admin@homeworth.com",
    password: process.env.ADMIN_PASSWORD || "Admin@123456",
    fullName: "System Administrator",
    phone: "+1234567890",
    role: USER_ROLE.ADMIN,
  },
  {
    email: process.env.SUPER_ADMIN_EMAIL || "superadmin@homeworth.com",
    password: process.env.SUPER_ADMIN_PASSWORD || "SuperAdmin@123456",
    fullName: "Super Admin",
    phone: "+1234567891",
    role: USER_ROLE.SUPER_ADMIN,
  },
  {
    email: "manager@homeworth.com",
    password: "Manager@123456",
    fullName: "Test Manager",
    phone: "+1234567892",
    role: USER_ROLE.MANAGER,
  },
];

/**
 * Hash password using bcrypt
 */
async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

/**
 * Create or update admin user
 */
async function createAdminUser(dataSource: DataSource, config: AdminUserConfig): Promise<void> {
  const userRepository = dataSource.getRepository(User);

  try {
    // Check if user already exists
    const existingUser = await userRepository.findOne({
      where: { email: config.email },
    });

    if (existingUser) {
      console.log(`ℹ️  User ${config.email} already exists. Updating...`);

      // Update existing user
      const passwordHash = await hashPassword(config.password);
      existingUser.passwordHash = passwordHash;
      existingUser.fullName = config.fullName;
      if (config.phone) {
        existingUser.phone = config.phone;
      }
      existingUser.role = config.role;
      existingUser.isActive = true;
      existingUser.isDeleted = false;
      existingUser.deletedAt = null;

      await userRepository.save(existingUser);
      console.log(`✅ Updated user: ${config.email} (${config.role})`);
    } else {
      // Create new user
      const passwordHash = await hashPassword(config.password);

      const newUser = userRepository.create({
        email: config.email,
        passwordHash,
        fullName: config.fullName,
        phone: config.phone,
        role: config.role,
        isActive: true,
        isDeleted: false,
      });

      await userRepository.save(newUser);
      console.log(`✅ Created user: ${config.email} (${config.role})`);
    }
  } catch (error) {
    console.error(`❌ Error creating/updating user ${config.email}:`, error.message);
    throw error;
  }
}

/**
 * Main seed function
 */
async function seed() {
  console.log("🌱 Starting admin user seeding...\n");

  let dataSource: DataSource | undefined;

  try {
    // Initialize database connection
    console.log("📡 Connecting to database...");
    dataSource = await AppDataSource.initialize();
    console.log("✅ Database connected\n");

    // Create admin users
    console.log("👤 Creating/updating admin users...\n");

    for (const adminConfig of ADMIN_USERS) {
      await createAdminUser(dataSource, adminConfig);
    }

    console.log("\n🎉 Seeding completed successfully!");
    console.log("\n📋 Admin Users Created:");
    console.log("─".repeat(80));

    for (const admin of ADMIN_USERS) {
      console.log(`\n👤 ${admin.fullName}`);
      console.log(`   Email: ${admin.email}`);
      console.log(`   Password: ${admin.password}`);
      console.log(`   Role: ${admin.role}`);
    }

    console.log("\n" + "─".repeat(80));
    console.log("\n⚠️  IMPORTANT: Change these passwords in production!");
    console.log("💡 You can set custom credentials via environment variables:");
    console.log("   - ADMIN_EMAIL");
    console.log("   - ADMIN_PASSWORD");
    console.log("   - SUPER_ADMIN_EMAIL");
    console.log("   - SUPER_ADMIN_PASSWORD\n");
  } catch (error) {
    console.error("\n❌ Seeding failed:", error.message);
    console.error(error);
    process.exit(1);
  } finally {
    // Close database connection
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
      console.log("📡 Database connection closed");
    }
  }
}

// Run the seed script
if (require.main === module) {
  seed()
    .then(() => {
      console.log("\n✨ Done!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("\n💥 Fatal error:", error);
      process.exit(1);
    });
}

export { createAdminUser, seed };
