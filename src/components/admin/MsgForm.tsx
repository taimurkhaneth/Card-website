"use client";
import { useActionState, type ReactNode } from "react";
import type { Msg } from "@/app/actions/team";

/** A form that runs a server action and shows its message underneath. */
export function MsgForm({ action, children, className, button = "Save" }: { action: (s: Msg, fd: FormData) => Promise<Msg>; children: ReactNode; className?: string; button?: string }) {
  const [state, run, pending] = useActionState<Msg, FormData>(action, undefined);
  return (
    <form action={run} className={className}>
      {children}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button className="btn btn-primary btn-sm" disabled={pending}>{pending ? "Saving…" : button}</button>
        {state?.ok && <p className="text-sm text-emerald-700" role="status">{state.ok}</p>}
        {state?.error && <p className="text-sm text-anaar" role="alert">{state.error}</p>}
      </div>
    </form>
  );
}
