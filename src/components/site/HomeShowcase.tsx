"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";
import type { Occasion, OccasionKey } from "@/lib/occasions";
import { BlossomSprig, OccasionIcon, Silk } from "./Ornaments";

/* ------------------------------------------------------------------ */
/* Hero: three real invitations on a pedestal, the wedding one editable. */
/* ------------------------------------------------------------------ */
export function Hero({ left, center, right }: { left: TemplateRow; center: TemplateRow; right: TemplateRow }) {
  const [groom, setGroom] = useState("Hassan");
  const [bride, setBride] = useState("Ayesha");
  const wed = useMemo(() => demoData("wedding"), []);
  const eid = useMemo(() => demoData("eid"), []);
  const bday = useMemo(() => demoData("birthday"), []);
  const wedContent = { ...wed.content, groomName: groom.trim() || "Hassan", brideName: bride.trim() || "Ayesha" };

  return (
    <section className="relative overflow-hidden" style={{ background: "radial-gradient(120% 90% at 78% 20%, #FBF3F0 0%, #F5E3E0 45%, #F0D7D6 100%)" }}>
      {/* painted arch and blossoms */}
      <div aria-hidden className="hidden lg:block pointer-events-none absolute right-[4%] top-[10%] h-[100%] w-[46%] arch bg-[#FBF4F1]/80 ring-1 ring-gota/25" />
      <BlossomSprig className="pointer-events-none absolute -left-24 -top-16 w-[220px] sm:w-[250px] opacity-90 hidden sm:block" />
      <BlossomSprig className="pointer-events-none absolute -right-12 -top-6 w-[170px] sm:w-[340px] opacity-90 -scale-x-100" />
      <BlossomSprig className="pointer-events-none absolute -left-16 bottom-[-40px] w-[260px] opacity-70 -scale-y-100 hidden lg:block" />

      <Silk className="pointer-events-none absolute right-0 bottom-0 w-[70%] lg:w-[44%] h-[90px] sm:h-[150px] lg:h-[190px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-24 pb-16 lg:pt-28 lg:pb-20 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-4 items-center">
        <div className="relative z-10" style={{ animation: "rise .9s cubic-bezier(.2,.7,.2,1) both" }}>
          <p className="text-[12.5px] uppercase tracking-[0.32em] text-ink-soft">Digital invitations for every occasion</p>
          <h1 className="font-display text-[48px] sm:text-[66px] lg:text-[78px] leading-[0.98] tracking-[-0.015em] mt-5 max-w-[12ch]">
            Every occasion deserves a <em className="italic font-medium">beautiful</em> invitation
          </h1>
          <p className="mt-6 text-lg sm:text-[19px] text-ink-soft max-w-[42ch] leading-relaxed">
            Personalised invitations your guests open on their phone, with replies, wishes and a link for every family. Try any design free with your own details.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/designs" className="btn btn-primary px-7 py-3.5 text-[16px]">Explore designs</Link>
            <a href="#live-demo" className="btn btn-ghost px-6 py-3.5 text-[16px] bg-paper/60">
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10 8.5v7l5.5-3.5Z" fill="currentColor" /></svg>
              Watch the demo
            </a>
          </div>
          <div className="mt-9 max-w-[420px] rounded-2xl bg-paper/70 ring-1 ring-gota/30 p-4 backdrop-blur-sm">
            <p className="text-[14.5px] text-ink-soft mb-2.5">Type two names and the wedding invitation changes</p>
            <div className="grid grid-cols-2 gap-3">
              <input className="input" value={bride} maxLength={20} onChange={e => setBride(e.target.value)} aria-label="First name" />
              <input className="input" value={groom} maxLength={20} onChange={e => setGroom(e.target.value)} aria-label="Second name" />
            </div>
          </div>
        </div>

        <div className="relative h-[380px] sm:h-[600px] lg:h-[640px]" style={{ animation: "rise 1.1s .12s cubic-bezier(.2,.7,.2,1) both" }}>
          {/* marble pedestal */}
          <div aria-hidden className="absolute left-[8%] right-[8%] bottom-[7%] h-[13%] rounded-[50%/40%] shadow-[0_30px_50px_-20px_rgba(84,38,63,.45)]"
            style={{ background: "repeating-linear-gradient(115deg, transparent 0 46px, rgba(150,120,110,.10) 47px 48px), linear-gradient(180deg,#FFFFFF 0%,#F1E4DF 50%,#DCC6BE 100%)", boxShadow: "inset 0 2px 0 #fff, 0 30px 50px -20px rgba(84,38,63,.45)" }} />
          <PhoneLink href={`/designs/${left.slug}?o=birthday`} label={`${left.name} as a birthday invitation`}
            className="absolute left-[3%] sm:left-[8%] top-[17%] w-[36%] sm:w-[31%] -rotate-[7deg] origin-bottom-right z-0">
            <Invitation mode="cover" template={left} content={bday.content} events={bday.events} />
          </PhoneLink>
          <PhoneLink href={`/designs/${right.slug}?o=eid`} label={`${right.name} as an Eid invitation`}
            className="absolute right-[3%] sm:right-[8%] top-[17%] w-[36%] sm:w-[31%] rotate-[7deg] origin-bottom-left z-0">
            <Invitation mode="cover" template={right} content={eid.content} events={eid.events} />
          </PhoneLink>
          <PhoneLink href={`/designs/${center.slug}?o=wedding`} label={`${center.name} as a wedding invitation`}
            className="absolute left-1/2 -translate-x-1/2 top-[2%] w-[46%] sm:w-[40%] z-10" big>
            <Invitation mode="cover" template={center} content={wedContent} events={wed.events} />
          </PhoneLink>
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
/* Explore by occasion: arched windows, each a real invitation.        */
/* ------------------------------------------------------------------ */
export function OccasionTiles({ items }: { items: { o: Occasion; t: TemplateRow }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 max-w-[960px] mx-auto">
      {items.map(({ o, t }) => {
        const d = demoData(o.key);
        return (
          <Link key={o.key} href={`/invitations/${o.key}`} className="group block rounded-t-[999px] rounded-b-[22px] bg-[#FBF5F2] ring-1 ring-gota/40 p-2 pb-0 shadow-[0_18px_40px_-26px_rgba(84,38,63,.5)] transition-transform duration-500 hover:-translate-y-1.5">
            <div className="arch overflow-hidden ring-1 ring-gota/30 h-[190px] sm:h-[230px]">
              <div className="-mt-[6%]"><Scaled height={620}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled></div>
            </div>
            <div className="text-center px-2 pt-3 pb-4">
              <OccasionIcon name={o.key} className="w-7 h-7 mx-auto text-gota" />
              <p className="font-display text-[21px] sm:text-[23px] leading-tight mt-1.5">{o.label}</p>
              <p className="text-[13.5px] text-ink-soft leading-snug mt-1 hidden sm:block">{o.line}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Signature collections: one arch per design family.                  */
/* ------------------------------------------------------------------ */
export function StyleRail({ groups }: { groups: { name: string; line: string; t: TemplateRow; count: number; occasion: OccasionKey }[] }) {
  return (
    <div className="-mx-5 px-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
      <div className="flex gap-5 w-max mx-auto">
        {groups.map(g => {
          const d = demoData(g.occasion);
          return (
            <Link key={g.name} href={`/designs?c=${encodeURIComponent(g.name)}`} className="group block w-[190px] sm:w-[200px] shrink-0 rounded-t-[999px] rounded-b-[18px] bg-paper ring-1 ring-gota/45 p-1.5 shadow-[0_18px_40px_-28px_rgba(84,38,63,.55)] transition-transform duration-500 hover:-translate-y-1.5">
              <div className="arch overflow-hidden h-[210px]"><Scaled height={640}><Invitation mode="cover" template={g.t} content={d.content} events={d.events} /></Scaled></div>
              <div className="text-center px-2 pt-3 pb-3.5">
                <p className="font-display text-[22px] leading-tight">{g.name}</p>
                <p className="text-[12.5px] text-ink-soft mt-1 leading-snug min-h-[2.4em]">{g.line}</p>
                <p className="text-[12px] text-gota mt-1.5">{g.count} {g.count === 1 ? "design" : "designs"}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A strip of tall invitation cards, each worded for an occasion.      */
/* ------------------------------------------------------------------ */
export function DesignStrip({ items }: { items: { t: TemplateRow; o: OccasionKey }[] }) {
  return (
    <div className="-mx-5 px-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
      <div className="flex gap-4 w-max">
        {items.map(({ t, o }, i) => {
          const d = demoData(o);
          return (
            <Link key={`${t.slug}-${i}`} href={`/designs/${t.slug}?o=${o}`} className="group block w-[170px] sm:w-[200px] shrink-0">
              <div className="rounded-[18px] overflow-hidden ring-1 ring-gota/50 shadow-[0_20px_40px_-26px_rgba(84,38,63,.6)] transition-transform duration-500 group-hover:-translate-y-1.5">
                <Scaled height={700}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled>
              </div>
              <p className="text-[14px] mt-2.5 font-medium">{t.name}</p>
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
