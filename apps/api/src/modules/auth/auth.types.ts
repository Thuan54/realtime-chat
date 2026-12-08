export interface AuthUser {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  createdAt: string;
}

export interface LoginInput {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterInput {
  email: string;
  username: string;
  password: string;
}

export interface AuthSession {
  sessionId: string;
  sessionToken: string;
  expiresAt: Date;
}

export interface AuthenticatedRequest {
  userId: string;
  sessionId: string;
}
