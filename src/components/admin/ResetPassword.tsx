"use client";
import { useActionState, useState } from "react";
import { adminResetPassword, type PwState } from "@/app/actions/admin";

export function ResetPassword({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<PwState, FormData>(adminResetPassword, undefined);
  if (!open) return <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(true)}>Set password</button>;
  return (
    <form action={action} className="grid gap-2 w-56">
      <input type="hidden" name="id" value={id} />
      <input name="password" type="text" minLength={8} className="input text-sm" placeholder="New password" />
      <div className="flex gap-2"><button className="btn btn-primary btn-sm" disabled={pending}>Save</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>Cancel</button></div>
      {state?.msg && <p className="text-xs text-ink-soft">{state.msg}</p>}
    </form>
  );
}
