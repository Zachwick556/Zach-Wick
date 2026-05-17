"use server";

import { redirect } from "next/navigation";
import {
  authConfigurationError,
  clearSessionCookie,
  setSessionCookie,
  verifyPassword,
} from "@/lib/job-agent/auth";

export type LoginState = {
  error: string | null;
};

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const configError = authConfigurationError();
  if (configError) return { error: configError };

  const password = String(formData.get("password") ?? "");
  if (!verifyPassword(password)) {
    return { error: "That password did not work." };
  }

  await setSessionCookie();
  redirect("/job-agent");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/job-agent/login");
}
