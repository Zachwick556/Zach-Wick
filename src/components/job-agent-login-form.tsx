"use client";

import { useActionState } from "react";
import { Loader2, LockKeyhole } from "lucide-react";
import { loginAction, type LoginState } from "@/app/job-agent/login/actions";

const initialState: LoginState = { error: null };

export function JobAgentLoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className="grid gap-2 text-left text-sm font-medium text-slate-200">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          className="h-12 rounded-lg border border-white/10 bg-black/30 px-3 text-base text-white outline-none transition focus:border-sky-300/60 focus:ring-2 focus:ring-sky-400/20"
          required
        />
      </label>
      {state.error ? <p className="text-sm text-amber-200">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-4 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? <Loader2 size={16} className="animate-spin" /> : <LockKeyhole size={16} />}
        Unlock Job Agent
      </button>
    </form>
  );
}
