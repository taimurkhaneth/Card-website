"use client";
import { useRef, useState } from "react";

export function Upload({ kind, label, hint, value, onChange }: { kind: "image" | "audio"; label: string; hint?: string; value: string; onChange: (url: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function pick(f: File) {
    setBusy(true); setErr("");
    const fd = new FormData();
    fd.append("file", f); fd.append("kind", kind);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) { setErr(j.error || "Upload failed. Try a smaller file."); return; }
    onChange(j.url);
  }
  return (
    <div className="field">
      <span>{label}</span>
      {value ? (
        kind === "image"
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={value} alt="" className="w-full h-36 object-cover rounded-xl ring-1 ring-[#EADDE0]" />
          : <audio src={value} controls className="w-full" />
      ) : (
        <div className="h-36 rounded-xl border border-dashed border-[#D5C6CA] grid place-items-center text-sm text-ink-soft bg-[#FBF7F7]">
          {kind === "image" ? "No photo yet" : "No music yet"}
        </div>
      )}
      <div className="flex gap-2 mt-1">
        <button type="button" className="btn btn-ghost btn-sm" disabled={busy} onClick={() => ref.current?.click()}>{busy ? "Uploading" : value ? "Replace" : "Upload"}</button>
        {value && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange("")}>Remove</button>}
      </div>
      <input ref={ref} type="file" hidden accept={kind === "image" ? "image/png,image/jpeg,image/webp" : "audio/*"} onChange={e => { const f = e.target.files?.[0]; if (f) pick(f); e.target.value = ""; }} />
      {hint && <small className="text-xs text-ink-soft">{hint}</small>}
      {err && <small className="text-xs text-anaar" role="alert">{err}</small>}
    </div>
  );
}
