import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import * as jwt from "jsonwebtoken";
import jwksClient from "jwks-rsa";

interface JwksClientOptions {
  jwksUri: string;
  cache: boolean;
  rateLimit: boolean;
  jwksRequestsPerMinute: number;
}

@Injectable()
export class JwtVerificationService {
  private readonly logger = new Logger(JwtVerificationService.name);
  private ssoClient: jwksClient.JwksClient;
  private b2cClient: jwksClient.JwksClient;
  private azureClientId = process.env.AZURE_CLIENT_ID;

  constructor() {
    const tenantId = process.env.AZURE_TENANT_ID;
    const b2cTenant = process.env.AZURE_B2C_TENANT;
    const b2cPolicy = process.env.AZURE_B2C_POLICY;

    // SSO JWKS client
    this.ssoClient = jwksClient({
      jwksUri: `https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`,
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 5,
    });

    // B2C JWKS client
    this.b2cClient = jwksClient({
      jwksUri: `https://${b2cTenant}.b2clogin.com/${b2cTenant}.onmicrosoft.com/${b2cPolicy}/discovery/v2.0/keys`,
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 5,
    });
  }

  async verifyToken(token: string) {
    try {
      // Decode without verification first to get header
      const decoded = jwt.decode(token, { complete: true });
      console.log("🚀 ~ JwtVerificationService ~ verifyToken ~ decoded:", decoded);
      if (!decoded) {
        throw new UnauthorizedException("Invalid token format");
      }

      const { header } = decoded;
      const kid = header.kid;
      this.logger.debug(`Verifying token with kid=${kid}`);

      // Try B2C first (most common)
      try {
        const key = await this.getSigningKey(this.b2cClient, kid);
        return jwt.verify(token, key, { algorithms: ["RS256"], audience: this.azureClientId });
      } catch (b2cError) {
        this.logger.warn(`B2C verification failed (kid=${kid}): ${b2cError.message}. Trying SSO JWKS`);
        // If B2C fails, try SSO
        const key = await this.getSigningKey(this.ssoClient, kid);
        return jwt.verify(token, key, { algorithms: ["RS256"], audience: this.azureClientId });
      }
    } catch (error) {
      this.logger.error(`Token verification error: ${error.message}`);
      throw new UnauthorizedException(`Token verification failed: ${error.message}`);
    }
  }

  decodeToken(token: string): any {
    return jwt.decode(token);
  }

  private async getSigningKey(client: jwksClient.JwksClient, kid: string): Promise<string> {
    const key = await client.getSigningKey(kid);
    const signingKey = key.getPublicKey();
    return signingKey;
  }

  // Decode IDP token without verification (already verified by Azure)
  decodeIdpToken(idpToken: string): any {
    return jwt.decode(idpToken);
  }
}
