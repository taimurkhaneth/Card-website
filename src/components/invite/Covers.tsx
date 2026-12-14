"use client";

import type { ArtSpec, Content, EventItem, Layout } from "@/lib/types";
import { ArtCover } from "./Art";
import { dateParts, fmtDate } from "@/lib/format";
import { ArchFrame, Balloon, Bunting, Filigree, Flourish, Garland, LeafSprig, Marigold, RoseCluster, Star8 } from "./Ornaments";
import { namesOf } from "./names";

type P = { layout: Layout; content: Content; first: EventItem | null; still?: boolean; art?: ArtSpec | null; eventCount?: number };

export function Covers(p: P) {
  switch (p.layout) {
    case "mehrab": return <MehrabCover {...p} />;
    case "curtain": return <CurtainCover {...p} />;
    case "floral": return <FloralCover {...p} />;
    case "mehndi": return <MehndiCover {...p} />;
    case "modern": return <ModernCover {...p} />;
    case "reel": return <ReelCover {...p} />;
    case "party": return <PartyCover {...p} />;
    case "art": return <ArtCover art={p.art} content={p.content} first={p.first} eventCount={p.eventCount ?? 0} still={p.still} />;
  }
}

function Names({ content, className = "" }: { content: Content; className?: string }) {
  const n = namesOf(content);
  return (
    <h1 className={`cv-names ${className}`}>
      <span className="cv-name">{n.a}</span>
      {n.b && <span className="cv-amp">&amp;</span>}
      {n.b && <span className="cv-name">{n.b}</span>}
    </h1>
  );
}

function Lead({ content }: { content: Content }) {
  if (content.kind === "birthday") return <p className="cv-lead">{content.intro || "You are invited to"}</p>;
  return <p className="cv-lead">{content.intro}</p>;
}

function Sub({ content, first }: { content: Content; first: EventItem | null }) {
  if (content.kind === "birthday") {
    return <p className="cv-sub">{content.ageText ? `is turning ${content.ageText}` : content.eventTitle}</p>;
  }
  return first ? <p className="cv-date">{fmtDate(first.date)}</p> : null;
}

function MehrabCover({ content, first }: P) {
  return (
    <section className="cv cv-mehrab">
      {content.showBismillah && <p className="cv-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
      <div className="cv-arch">
        <ArchFrame className="cv-arch-svg" />
        <div className="cv-arch-inner">
          <Star8 size={22} style={{ color: "var(--gold)" }} />
          <Lead content={content} />
          <Names content={content} />
          <Sub content={content} first={first} />
          {content.kind === "birthday" && first && <p className="cv-date">{fmtDate(first.date)}</p>}
        </div>
      </div>
    </section>
  );
}

function CurtainCover({ content, first }: P) {
  return (
    <section className="cv cv-curtain">
      <div className="cv-frame">
        <Filigree className="cv-fil tl" /><Filigree className="cv-fil tr" /><Filigree className="cv-fil bl" /><Filigree className="cv-fil br" />
        <div className="cv-frame-inner">
          <Lead content={content} />
          <Flourish width={150} />
          <Names content={content} />
          <Flourish width={150} />
          <Sub content={content} first={first} />
          {content.kind === "birthday" && first && <p className="cv-date">{fmtDate(first.date)}</p>}
        </div>
      </div>
    </section>
  );
}

function FloralCover({ content, first }: P) {
  return (
    <section className="cv cv-floral">
      <RoseCluster className="cv-rose tl" />
      <RoseCluster className="cv-rose br" flip />
      <div className="cv-floral-inner">
        <Lead content={content} />
        <Names content={content} />
        <LeafSprig className="cv-sprig" />
        <Sub content={content} first={first} />
        {content.kind === "birthday" && first && <p className="cv-date">{fmtDate(first.date)}</p>}
      </div>
    </section>
  );
}

function MehndiCover({ content, first }: P) {
  const title = first?.name || "Mehndi";
  return (
    <section className="cv cv-mehndi">
      <Bunting />
      <div className="cv-mehndi-flowers" aria-hidden>
        <span style={{ left: "6%", top: "18%" }}><Marigold size={54} /></span>
        <span style={{ right: "8%", top: "26%" }}><Marigold size={38} tone="var(--accent2)" /></span>
        <span style={{ left: "12%", bottom: "14%" }}><Marigold size={34} tone="var(--accent2)" /></span>
        <span style={{ right: "10%", bottom: "10%" }}><Marigold size={60} /></span>
      </div>
      <div className="cv-mehndi-inner">
        <p className="cv-mehndi-title">{content.kind === "wedding" ? title : content.intro}</p>
        <Names content={content} />
        <Sub content={content} first={first} />
        {content.kind === "birthday" && first && <p className="cv-date">{fmtDate(first.date)}</p>}
      </div>
      <div className="cv-mehndi-garlands" aria-hidden>
        <Garland count={7} size={22} /><Garland count={5} size={22} /><Garland count={7} size={22} />
      </div>
    </section>
  );
}

function ModernCover({ content, first }: P) {
  const n = namesOf(content);
  const d = first ? dateParts(first.date) : null;
  return (
    <section className="cv cv-modern">
      <p className="cv-lead">{content.kind === "birthday" ? content.intro : content.intro || "The wedding of"}</p>
      <h1 className={`cv-modern-names ${(n.a + n.b).replace(/\s/g, "").length > 12 || Math.max(...(n.a + " " + n.b).split(/\s+/).map(w => w.length)) > 8 ? "is-long" : ""}`}>
        <span>{n.a}</span>
        {n.b && <span className="cv-modern-amp" aria-hidden>&amp;</span>}
        {n.b && <span>{n.b}</span>}
      </h1>
      {content.kind === "birthday" && content.ageText && <p className="cv-sub">is turning {content.ageText}</p>}
      {d && (
        <div className="cv-modern-date">
          <span>{d.day}</span><span>{d.month}</span><span>{d.year}</span>
        </div>
      )}
    </section>
  );
}

function ReelCover({ content, first, still }: P) {
  return (
    <section className={`cv cv-reel ${content.coverPhoto ? "has-photo" : ""}`}>
      <div className="cv-reel-media" aria-hidden>
        {content.coverPhoto
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={content.coverPhoto} alt="" className={still ? "" : "kb"} />
          : <div className={`cv-reel-grad ${still ? "" : "kb"}`} />}
      </div>
      <div className="cv-reel-shade" aria-hidden />
      <div className="cv-reel-grain" aria-hidden />
      <div className="cv-reel-inner">
        <p className="cv-lead">{content.kind === "birthday" ? content.intro : "Save the date"}</p>
        <Names content={content} />
        <Sub content={content} first={first} />
        {content.kind === "birthday" && first && <p className="cv-date">{fmtDate(first.date)}</p>}
      </div>
      <div className="cv-reel-scroll" aria-hidden><span /></div>
    </section>
  );
}

function PartyCover({ content, first }: P) {
  const n = namesOf(content);
  return (
    <section className="cv cv-party">
      <Balloon color="var(--accent)" className="cv-bal b1" />
      <Balloon color="var(--accent2)" className="cv-bal b2" />
      <Balloon color="var(--gold)" className="cv-bal b3" />
      <Balloon color="var(--accent2)" className="cv-bal b4" />
      <div className="cv-party-inner">
        <Lead content={content} />
        {content.kind === "birthday" && content.ageText ? (
          <>
            <h1 className="cv-party-name">{n.a}&rsquo;s</h1>
            <div className="cv-party-age"><span>{content.ageText}</span></div>
            <p className="cv-party-word">{/^\d+$/.test(content.ageText) ? `${ordinal(Number(content.ageText))} birthday` : "birthday"}</p>
          </>
        ) : (
          <Names content={content} />
        )}
        {first && <p className="cv-date">{fmtDate(first.date)}</p>}
      </div>
    </section>
  );
}

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
