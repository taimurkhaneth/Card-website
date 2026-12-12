"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";

export function HeroDemo({ templates }: { templates: TemplateRow[] }) {
  const [idx, setIdx] = useState(0);
  const [groom, setGroom] = useState("Hamza");
  const [bride, setBride] = useState("Ayesha");
  const t = templates[idx];
  const data = useMemo(() => demoData("wedding"), []);
  const content = { ...data.content, groomName: groom || "Hamza", brideName: bride || "Ayesha" };
  if (!t) return null;

  return (
    <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-14 lg:gap-10 items-center">
      <div style={{ animation: "rise .9s cubic-bezier(.2,.7,.2,1) both" }}>
        <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[72px] leading-[1.02] tracking-[-0.01em] max-w-[13ch]">
          The wedding card the whole family opens on WhatsApp
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-ink-soft max-w-[46ch] leading-relaxed">
          Pick a design, add your Mehndi, Nikkah, Baraat and Walima, and send one link. Change a time later and every card you have sent changes with it.
        </p>

        <div className="mt-9 panel p-5 sm:p-6 max-w-[520px]">
          <p className="text-[15px] font-medium mb-3">Try it with your names</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="field"><span>Groom</span><input className="input" value={groom} maxLength={24} onChange={e => setGroom(e.target.value)} /></label>
            <label className="field"><span>Bride</span><input className="input" value={bride} maxLength={24} onChange={e => setBride(e.target.value)} /></label>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Design">
              {templates.map((tp, i) => (
                <button key={tp.id} type="button" role="radio" aria-checked={i === idx} aria-label={tp.name} title={tp.name} onClick={() => setIdx(i)}
                  className={`w-9 h-9 rounded-full grid place-items-center transition-shadow ${i === idx ? "ring-2 ring-offset-2 ring-anaar ring-offset-white" : "ring-1 ring-[#DCCFD2]"}`}
                  style={{ background: `linear-gradient(135deg, ${tp.palette.bg} 50%, ${tp.palette.accent} 50%)` }} />
              ))}
              <span className="text-sm text-ink-soft ml-2">{t.name}</span>
            </div>
            <Link href={`/designs/${t.slug}`} className="btn btn-primary">Use this design</Link>
          </div>
        </div>
        <p className="mt-5 text-[15px] text-ink-soft">Free to try. Guests need no app. Pay once when you are happy.</p>
      </div>

      <div className="relative mx-auto w-full max-w-[340px]" style={{ animation: "rise 1.1s .15s cubic-bezier(.2,.7,.2,1) both" }}>
        <div aria-hidden className="absolute -inset-x-14 -top-12 -bottom-12 arch -z-10" style={{ background: "linear-gradient(180deg, #EAD3D7, rgba(247,238,238,0) 92%)" }} />
        <div className="phone">
          <div className="phone-screen">
            <Scaled height={760}>
              <Invitation key={t.id} mode="cover" template={t} content={content} events={data.events} />
            </Scaled>
          </div>
        </div>
        <Link href={`/demo/${t.slug}`} target="_blank" className="absolute -right-2 sm:-right-10 bottom-16 bg-white rounded-full pl-4 pr-5 py-2.5 shadow-lg text-[15px] font-medium ring-1 ring-[#EADDE0] hover:ring-anaar transition flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-anaar animate-pulse" /> Open the live card
        </Link>
      </div>
    </div>
  );
}
