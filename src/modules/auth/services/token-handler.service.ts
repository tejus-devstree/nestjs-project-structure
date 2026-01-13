// src/auth/services/token-handler.service.ts
import { Injectable, Logger } from "@nestjs/common";
import * as jwt from "jsonwebtoken";

import { UserLookupService } from "./user-lookup.service";
import { User } from "@common/modules/database";

export enum UserAuthProvider {
  AzureEntraSSO = "AzureEntraSSO",
  AzureB2C = "AzureB2C",
}

interface JwtClaimsResult {
  provider: UserAuthProvider;
  mainProviderUserId: string;
  altProviderUserId: string;
  email: string;
  name: string;
}

@Injectable()
export class TokenHandlerService {
  private readonly logger = new Logger(TokenHandlerService.name);
  constructor(private readonly userLookup: UserLookupService) {}

  async handleTokenValidated(tokenPayload: any): Promise<User> {
    // Step 1: Determine token type and extract claims
    const claimsResult = this.extractClaims(tokenPayload);
    this.logger.debug(`Extracted claims: ${JSON.stringify(claimsResult)}`);

    // Step 2: Lookup/create user in database
    const user = await this.userLookup.getUserByProviderId(
      claimsResult.provider,
      claimsResult.mainProviderUserId,
      claimsResult.altProviderUserId,
      claimsResult.email,
      claimsResult.name,
    );
    return user;
  }

  private extractClaims(tokenPayload: any): JwtClaimsResult {
    // Check if this is an SSO token (has IDP token nested)
    if (this.isAzureSSOToken(tokenPayload)) {
      return this.handleAzureSSOToken(tokenPayload);
    }

    // Otherwise, it's a B2C token
    return this.handleAzureB2CToken(tokenPayload);
  }

  private isAzureSSOToken(tokenPayload: any): boolean {
    // SSO tokens have an IDP access token embedded
    return !!tokenPayload.idp_access_token;
  }

  private handleAzureSSOToken(tokenPayload: any): JwtClaimsResult {
    // Decode the nested IDP token (don't verify - already verified by Entra)
    const idpToken = jwt.decode(tokenPayload.idp_access_token) as any;

    if (!idpToken) {
      throw new Error("Failed to decode IDP token");
    }

    return {
      provider: UserAuthProvider.AzureEntraSSO,
      mainProviderUserId: idpToken.oid, // Real Entra Object ID
      altProviderUserId: tokenPayload.oid, // B2C proxy ID
      email: idpToken.upn || idpToken.email, // UPN for internal users
      name: idpToken.name,
    };
  }

  private handleAzureB2CToken(tokenPayload: any): JwtClaimsResult {
    return {
      provider: UserAuthProvider.AzureB2C,
      mainProviderUserId: tokenPayload.oid,
      altProviderUserId: tokenPayload.oid, // Same for B2C
      email: Array.isArray(tokenPayload.emails) ? tokenPayload.emails[0] : tokenPayload.emails || tokenPayload.email,
      name: tokenPayload.name,
    };
  }
}
