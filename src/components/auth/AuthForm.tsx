"use client";
import { useActionState } from "react";
import Link from "next/link";
import { login, signup, type AuthState } from "@/app/actions/auth";

export function AuthForm({ mode, next, design }: { mode: "login" | "signup"; next?: string; design?: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === "login" ? login : signup, undefined);
  const q = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next || ""} />
      {mode === "signup" && (
        <>
          <label className="field"><span>Your name</span><input className="input" name="name" required autoComplete="name" /></label>
          <label className="field"><span>WhatsApp number</span><input className="input" name="phone" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" /></label>
        </>
      )}
      <label className="field"><span>Email</span><input className="input" type="email" name="email" required autoComplete="email" /></label>
      <label className="field"><span>Password</span><input className="input" type="password" name="password" required minLength={mode === "signup" ? 8 : 1} autoComplete={mode === "signup" ? "new-password" : "current-password"} /></label>
      {state?.error && <p className="text-anaar text-sm" role="alert">{state.error}</p>}
      <button className="btn btn-primary mt-2" disabled={pending}>
        {pending ? "One moment" : mode === "login" ? "Log in" : design ? `Create account and open ${design}` : "Create account"}
      </button>
      <p className="text-[15px] text-ink-soft text-center">
        {mode === "login"
          ? <>New here? <Link href={`/signup${q}`} className="text-anaar font-medium">Create an account</Link></>
          : <>Already have an account? <Link href={`/login${q}`} className="text-anaar font-medium">Log in</Link></>}
      </p>
    </form>
  );
}
