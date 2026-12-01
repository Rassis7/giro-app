import type { LoginInput } from "@base/contracts";
import { loginInputSchema } from "@base/contracts";

export const loginSchema = loginInputSchema;

export type LoginFormValues = LoginInput;
