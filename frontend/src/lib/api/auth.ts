import { apiFetch, setAuthToken } from "./client";
import { USE_MOCKS } from "./config";
import { delay } from "./mocks";
import type {
  AuthSession,
  EmailLoginRequest,
  GoogleSignInRequest,
  RegisterRequest,
  User,
} from "./types";

const MOCK_SESSION: AuthSession = {
  accessToken: "mock-access-token",
  expiresAt: Math.floor(Date.now() / 1000) + 3600,
  user: {
    id: "u_demo",
    fullName: "Demo Farmer",
    email: "demo@agrisupa.com",
    role: "farmer",
    region: "Eastern",
    createdAt: new Date().toISOString(),
  },
};

/** POST /auth/google — exchange a Google ID token for an AgriSupa session. */
export async function signInWithGoogle(
  body: GoogleSignInRequest,
): Promise<AuthSession> {
  const session = USE_MOCKS
    ? await delay(MOCK_SESSION)
    : await apiFetch<AuthSession>("/auth/google", { method: "POST", json: body });
  setAuthToken(session.accessToken);
  return session;
}

/** POST /auth/login — email/phone + password login. */
export async function login(body: EmailLoginRequest): Promise<AuthSession> {
  const session = USE_MOCKS
    ? await delay(MOCK_SESSION)
    : await apiFetch<AuthSession>("/auth/login", { method: "POST", json: body });
  setAuthToken(session.accessToken);
  return session;
}

/** POST /auth/register — create a farmer or processor account. */
export async function register(body: RegisterRequest): Promise<AuthSession> {
  const session = USE_MOCKS
    ? await delay(MOCK_SESSION)
    : await apiFetch<AuthSession>("/auth/register", {
        method: "POST",
        json: body,
      });
  setAuthToken(session.accessToken);
  return session;
}

/** GET /auth/me — current authenticated user. */
export async function getCurrentUser(): Promise<User> {
  if (USE_MOCKS) return delay(MOCK_SESSION.user);
  return apiFetch<User>("/auth/me");
}

/** POST /auth/logout */
export async function logout(): Promise<void> {
  if (!USE_MOCKS) await apiFetch<void>("/auth/logout", { method: "POST" });
  setAuthToken(null);
}
