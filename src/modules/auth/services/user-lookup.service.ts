// src/auth/services/user-lookup.service.ts
import { User } from "@common/modules/database";
import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { UserAuthProvider } from "./token-handler.service";

export enum UserProviderStatus {
  Ok = "Ok",
  UserNotFound = "UserNotFound",
  UserPairedWithAnotherProvider = "UserPairedWithAnotherProvider",
}

export enum UserStatus {
  Active = "Active",
  Disabled = "Disabled",
}

@Injectable()
export class UserLookupService {
  private readonly logger = new Logger(UserLookupService.name);
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getUserByProviderId(provider: UserAuthProvider, mainProviderUserId: string, altProviderUserId: string, email: string, name: string) {
    // Step 1: Try to find by provider user ID
    let user = await this.userRepository
      .createQueryBuilder("user")
      .where("user.providerUserId LIKE :mainId", { mainId: `%${mainProviderUserId}` })
      .orWhere("user.providerUserId LIKE :altId", { altId: `%${altProviderUserId}` })
      .getOne();

    // Step 2: If not found, try by email
    if (!user) {
      console.warn(`No user found with providerUserId=${mainProviderUserId} or ${altProviderUserId}`);

      user = await this.userRepository.findOne({
        where: { email: email.toLowerCase() },
      });

      if (user) {
        // User found by email, but check if already paired
        if (user.providerUserId) throw new UnauthorizedException("User is already registered with another auth provider");

        // User not paired yet - pair them now (first login)
        user.providerUserId = this.formatProviderId(provider, mainProviderUserId);
        user.email = email.toLowerCase();
        user.fullName = name;
        await this.userRepository.save(user);
      }
    }

    // Step 3: User still not found - reject
    if (!user) {
      this.logger.warn(
        `User not found during lookup. provider=${provider}, mainProviderUserId=${mainProviderUserId}, altProviderUserId=${altProviderUserId}, email=${email}`,
      );
      throw new UnauthorizedException("User is not registered");
    }

    // // Step 4: Check if user is disabled
    // if (user.userStatus === UserStatus.Disabled) throw new UnauthorizedException("User account is disabled");

    // Step 5: Always update to main provider ID and activity date
    if (user.providerUserId !== mainProviderUserId) user.providerUserId = this.formatProviderId(provider, mainProviderUserId);

    user.lastActivityDate = new Date();
    await this.userRepository.save(user);

    // Step 6: Return user info
    return user;
  }

  private formatProviderId(provider: UserAuthProvider, userId: string): string {
    return `${provider}:${userId}`;
  }
}
