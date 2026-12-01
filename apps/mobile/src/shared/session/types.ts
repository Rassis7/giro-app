import type { LoginResponse } from "@base/contracts";

export type AuthTokens = Pick<LoginResponse, "accessToken" | "refreshToken">;
