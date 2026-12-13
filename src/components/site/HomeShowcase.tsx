"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";
import type { Occasion, OccasionKey } from "@/lib/occasions";

/* ------------------------------------------------------------------ */
/* Hero: three real invitations from three occasions, names editable. */
/* ------------------------------------------------------------------ */
export function Hero({ left, center, right }: { left: TemplateRow; center: TemplateRow; right: TemplateRow }) {
  const [groom, setGroom] = useState("Hamza");
  const [bride, setBride] = useState("Ayesha");
  const wed = useMemo(() => demoData("wedding"), []);
  const eid = useMemo(() => demoData("eid"), []);
  const bday = useMemo(() => demoData("birthday"), []);
  const wedContent = { ...wed.content, groomName: groom.trim() || "Hamza", brideName: bride.trim() || "Ayesha" };

  return (
    <section className="relative overflow-hidden">

      <div className="relative mx-auto max-w-[1240px] px-5 pt-12 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-6 items-center">
        <div className="relative z-10" style={{ animation: "rise .9s cubic-bezier(.2,.7,.2,1) both" }}>
          <h1 className="font-display text-[46px] sm:text-[64px] lg:text-[76px] leading-[0.98] tracking-[-0.015em] max-w-[13ch]">
            Every occasion deserves a beautiful invitation
          </h1>
          <p className="mt-7 text-lg sm:text-[19px] text-ink-soft max-w-[44ch] leading-relaxed">
            Invitations your guests open on their phone, for weddings, birthdays, Eid, baby showers and every celebration in between. Try any design free with your own details.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/designs" className="btn btn-primary px-7 py-3.5 text-[16px]">Explore invitations</Link>
            <a href="#live-demo" className="btn btn-ghost px-7 py-3.5 text-[16px]">Watch a live demo</a>
          </div>
          <div className="mt-10 max-w-[440px] border-t border-gota/40 pt-6">
            <p className="text-[15px] text-ink-soft mb-3">Type two names and watch the centre invitation change</p>
            <div className="grid grid-cols-2 gap-3">
              <label className="field"><span className="sr-only">First name</span><input className="input" value={groom} maxLength={20} onChange={e => setGroom(e.target.value)} aria-label="First name" /></label>
              <label className="field"><span className="sr-only">Second name</span><input className="input" value={bride} maxLength={20} onChange={e => setBride(e.target.value)} aria-label="Second name" /></label>
            </div>
          </div>
        </div>

        <div className="relative h-[520px] sm:h-[600px] lg:h-[660px]" style={{ animation: "rise 1.1s .12s cubic-bezier(.2,.7,.2,1) both" }}>
          <div aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[-4%] h-[96%] w-[78%] arch bg-rose/70" />
          <div aria-hidden className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[-7%] h-[100%] w-[84%] arch border border-gota/40" />
          <PhoneLink href={`/designs/${left.slug}?o=eid`} label={`${left.name} as an Eid invitation`}
            className="absolute left-[2%] sm:left-[6%] top-[16%] w-[38%] sm:w-[34%] -rotate-[8deg] origin-bottom-right z-0">
            <Invitation mode="cover" template={left} content={eid.content} events={eid.events} />
          </PhoneLink>
          <PhoneLink href={`/designs/${right.slug}?o=birthday`} label={`${right.name} as a birthday invitation`}
            className="absolute right-[2%] sm:right-[6%] top-[16%] w-[38%] sm:w-[34%] rotate-[8deg] origin-bottom-left z-0">
            <Invitation mode="cover" template={right} content={bday.content} events={bday.events} />
          </PhoneLink>
          <PhoneLink href={`/designs/${center.slug}?o=wedding`} label={`${center.name} as a wedding invitation`}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[48%] sm:w-[42%] z-10" big>
            <Invitation mode="cover" template={center} content={wedContent} events={wed.events} />
          </PhoneLink>
          <p className="absolute bottom-0 left-0 right-0 text-center text-[13.5px] text-ink-soft">
            Eid, wedding and birthday: three real invitations. Tap one to open it.
          </p>
        </div>
      </div>
    </section>
  );
}

function PhoneLink({ href, label, className, children, big }: { href: string; label: string; className: string; children: React.ReactNode; big?: boolean }) {
  return (
    <Link href={href} aria-label={label} className={`group block transition-transform duration-500 hover:-translate-y-2 ${className}`}>
      <div className={`phone ${big ? "" : "!p-2 !rounded-[32px]"}`}>
        <div className={`phone-screen ${big ? "" : "!rounded-[24px]"}`}>
          <Scaled height={760}>{children}</Scaled>
        </div>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Browse by occasion: each tile is a real invitation in that role.    */
/* ------------------------------------------------------------------ */
export function OccasionTiles({ items }: { items: { o: Occasion; t: TemplateRow }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-7">
      {items.map(({ o, t }) => {
        const d = demoData(o.key);
        return (
          <Link key={o.key} href={`/invitations/${o.key}`} className="group block">
            <div className="arch overflow-hidden ring-1 ring-gota/40 bg-white p-1.5 transition-transform duration-500 group-hover:-translate-y-1.5">
              <div className="arch overflow-hidden">
                <Scaled height={620}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled>
              </div>
            </div>
            <p className="font-display text-[22px] sm:text-[24px] leading-tight mt-4">{o.label}</p>
            <p className="text-[14.5px] text-ink-soft leading-snug mt-1 max-w-[30ch]">{o.line}</p>
          </Link>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Styles: one rail per design family, from the real catalogue.        */
/* ------------------------------------------------------------------ */
export function StyleRail({ groups }: { groups: { name: string; line: string; t: TemplateRow; count: number; occasion: OccasionKey }[] }) {
  return (
    <div className="-mx-5 px-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
      <div className="flex gap-6 w-max">
        {groups.map(g => {
          const d = demoData(g.occasion);
          return (
            <Link key={g.name} href={`/designs?c=${encodeURIComponent(g.name)}`} className="group block w-[220px] sm:w-[240px] shrink-0">
              <div className="arch overflow-hidden ring-1 ring-gota/50 p-1.5 transition-transform duration-500 group-hover:-translate-y-1.5">
                <div className="arch overflow-hidden"><Scaled height={600}><Invitation mode="cover" template={g.t} content={d.content} events={d.events} /></Scaled></div>
              </div>
              <p className="font-display text-[26px] leading-tight text-paper mt-4">{g.name}</p>
              <p className="text-[14px] text-paper/70 mt-1">{g.line}</p>
              <p className="text-[13px] text-gota mt-2">{g.count} {g.count === 1 ? "design" : "designs"}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp: how a shared invitation arrives.                          */
/* ------------------------------------------------------------------ */
export function WhatsAppMock({ t }: { t: TemplateRow }) {
  const d = useMemo(() => demoData("wedding"), []);
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div className="phone">
        <div className="phone-screen h-[600px] flex flex-col" style={{ background: "#ECE5DD" }}>
          <div className="pt-12 pb-3 px-4 flex items-center gap-3" style={{ background: "#075E54" }}>
            <span className="w-9 h-9 rounded-full bg-white/25 grid place-items-center text-white text-sm font-semibold">K</span>
            <div><p className="text-white text-[15px] font-semibold leading-tight">Khan family</p><p className="text-white/70 text-[12px]">14 participants</p></div>
          </div>
          <div className="flex-1 p-3 flex flex-col justify-end gap-2">
            <div className="self-end max-w-[86%] rounded-lg rounded-tr-none bg-[#DCF8C6] p-1.5 shadow-sm">
              <div className="rounded-md overflow-hidden bg-white">
                <div className="h-[150px] overflow-hidden flex items-center"><Scaled height={700}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled></div>
                <div className="px-2.5 py-2 bg-[#F0F0F0]">
                  <p className="text-[13px] font-semibold text-[#111] leading-tight">Hamza &amp; Ayesha: you are invited</p>
                  <p className="text-[11.5px] text-[#555] mt-0.5 leading-snug line-clamp-2">We request the honour of your presence and your prayers…</p>
                  <p className="text-[11px] text-[#777] mt-1">noorerasm.com</p>
                </div>
              </div>
              <p className="text-[13.5px] text-[#111] px-1.5 pt-1.5 leading-snug">Assalam o Alaikum, Rehman family. You are invited to Hamza &amp; Ayesha&rsquo;s wedding. Please open your card here:</p>
              <p className="text-[13px] text-[#039BE5] px-1.5 break-all">noorerasm.com/i/h8kq2a/rehman</p>
              <p className="text-[10.5px] text-[#777] text-right px-1.5">9:41 pm</p>
            </div>
            <div className="self-start max-w-[70%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
              <p className="text-[12px] font-semibold text-[#C2185B]">Phuppo</p>
              <p className="text-[13.5px] text-[#111]">MashaAllah, so beautiful! Replied for 4 of us</p>
              <p className="text-[10.5px] text-[#777] text-right">9:44 pm</p>
            </div>
          </div>
        </div>
      </div>
      <p className="text-center text-[13px] text-ink-soft mt-3">An example of a shared personal link. Names are sample text.</p>
    </div>
  );
}
