export interface TokenPayload {
  sub: string;
  email: string;
  role: string;
  sessionId: string;
  type: "access";
}

export interface AuthTokens {
  accessToken: string;
  expiresIn: number;
}
