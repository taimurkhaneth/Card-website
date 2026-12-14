"use client";

import { useEffect, useRef, useState } from "react";
import type { ArtSpec, Content, EventItem, Layout } from "@/lib/types";
import { ArtCard } from "./Art";
import { Garland, JaaliPattern, Seal, Star8 } from "./Ornaments";
import { namesOf } from "./names";

type P = { layout: Layout; content: Content; guestName?: string; onOpen: () => void; onDone: () => void; art?: ArtSpec | null; first?: EventItem | null; eventCount?: number };

type ArtOpener = "doors" | "envelope" | "gift";
const ART_DURATION: Record<ArtOpener, number> = { doors: 1750, envelope: 2300, gift: 1500 };
function openerFor(art?: ArtSpec | null): ArtOpener {
  const st = art?.style;
  if (st === "kids") return "gift";
  if (st === "anniv" || st === "adult" || st === "gender") return "envelope";
  return "doors";
}

const DURATION: Record<Layout, number> = { mehrab: 1900, curtain: 2000, floral: 2100, mehndi: 1600, modern: 1500, reel: 3300, party: 2300, art: 1700 };

export function Openings({ layout, content, guestName, onOpen, onDone, art, first, eventCount }: P) {
  const [phase, setPhase] = useState<"idle" | "opening">("idle");
  const reduce = useRef(false);
  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  const n = namesOf(content);

  const kind = layout === "art" ? openerFor(art) : null;
  const open = () => {
    if (phase !== "idle") return;
    onOpen();
    setPhase("opening");
    setTimeout(onDone, reduce.current ? 250 : kind ? ART_DURATION[kind] : DURATION[layout]);
  };

  const hint = guestName ? `${guestName}, tap to open` : "Tap to open";
  const common = {
    className: `op op-${layout} ${phase === "opening" ? "is-opening" : ""}`,
    onClick: open,
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } },
    role: "button" as const,
    tabIndex: 0,
    "aria-label": "Open the invitation",
  };

  switch (layout) {
    case "art": {
      if (!art) return <div {...common}><p className="op-art-hint">{hint}</p></div>;
      const card = <ArtCard art={art} content={content} first={first ?? null} eventCount={eventCount ?? 0} bare />;
      const backdrop = <div className="art-backdrop" style={{ backgroundImage: `url(${art.image})` }} aria-hidden />;
      if (kind === "doors") return (
        <div {...common} className={`${common.className} opx opx-doors ${art.dark ? "is-dark" : ""}`}>
          {backdrop}
          <div className="opx-light" aria-hidden />
          {(["l", "r"] as const).map(side => (
            <div key={side} className={`opx-door ${side}`} aria-hidden>
              <JaaliPattern id={`opx-j${side}`} />
              <span className="opx-arch" /><span className="opx-ring" />
            </div>
          ))}
          <div className="opx-center">
            <div className="opx-seal"><span>{n.initials}</span></div>
            <p className="opx-hint">{hint}</p>
          </div>
        </div>
      );
      if (kind === "envelope") return (
        <div {...common} className={`${common.className} opx opx-env ${art.dark ? "is-dark" : ""}`} style={{ ["--env" as string]: art.bg ?? "#EFE4D2" }}>
          {backdrop}
          <div className="opx-env-stage">
            <div className="opx-env-back" aria-hidden />
            <div className="opx-env-pocket"><div className="opx-env-card">{card}</div></div>
            <div className="opx-env-front" aria-hidden />
            <div className="opx-env-flap" aria-hidden />
            <div className="opx-seal opx-env-seal"><span>{n.initials}</span></div>
          </div>
          <p className="opx-hint">{hint}</p>
        </div>
      );
      return (
        <div {...common} className={`${common.className} opx opx-gift`} style={{ ["--gift" as string]: art.accent ?? "#E98AA6" }}>
          {backdrop}
          <div className="opx-gift-stage">
            <div className="opx-burst" aria-hidden>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 20}deg`, ["--c" as string]: ["#F28BA8", "#7CC3F0", "#F7CF5D", "#8BD3A1", "#B69CF0", "#F59E6B"][i % 6] }} />)}</div>
            <div className="opx-gift-box" aria-hidden><span className="opx-gift-ribbon" /></div>
            <div className="opx-gift-lid" aria-hidden><span className="opx-gift-ribbon" /><span className="opx-gift-bow l" /><span className="opx-gift-bow r" /></div>
          </div>
          <p className="opx-hint">{hint}</p>
        </div>
      );
    }
    case "mehrab":
      return (
        <div {...common}>
          <div className="op-door left"><JaaliPattern id="jl" /><div className="op-door-edge" /></div>
          <div className="op-door right"><JaaliPattern id="jr" /><div className="op-door-edge" /></div>
          <div className="op-center">
            <Star8 size={34} style={{ color: "var(--gold)" }} />
            <p className="op-names">{n.b ? `${n.a} & ${n.b}` : n.a}</p>
            <p className="op-hint">{hint}</p>
          </div>
        </div>
      );
    case "curtain":
      return (
        <div {...common}>
          <div className="op-drape left"><span className="op-tie" /></div>
          <div className="op-drape right"><span className="op-tie" /></div>
          <div className="op-valance" />
          <div className="op-center">
            <div className="op-medallion"><span>{n.initials}</span></div>
            <p className="op-hint">{hint}</p>
          </div>
        </div>
      );
    case "floral":
      return (
        <div {...common}>
          <div className="op-env">
            <div className="op-env-back" />
            <div className="op-env-card"><span>{n.b ? `${n.a} & ${n.b}` : n.a}</span></div>
            <div className="op-env-front" />
            <div className="op-env-flap" />
            <div className="op-env-seal"><Seal initials={n.initials} /></div>
          </div>
          <p className="op-hint">{guestName ? `For ${guestName}` : "You have a letter"}<br /><small>Tap the seal</small></p>
        </div>
      );
    case "mehndi":
      return (
        <div {...common}>
          <div className="op-strings" aria-hidden>
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="op-string" style={{ ["--i" as string]: i }}><Garland count={6 + (i % 3) * 2} size={24} /></div>
            ))}
          </div>
          <div className="op-center">
            <div className="op-dhol">{n.initials}</div>
            <p className="op-hint">{hint}</p>
          </div>
        </div>
      );
    case "modern":
      return (
        <div {...common}>
          <div className="op-center">
            <p className="op-names">{(n.b ? `${n.a} & ${n.b}` : n.a).split("").map((ch, i) => <span key={i} style={{ ["--i" as string]: i }}>{ch === " " ? " " : ch}</span>)}</p>
            <span className="op-line" />
            <p className="op-hint">{hint}</p>
          </div>
        </div>
      );
    case "reel":
      return (
        <div {...common}>
          <div className="op-leader">
            <div className="op-leader-ring"><span className="op-sweep" /></div>
            <div className="op-leader-nums" aria-hidden><span>3</span><span>2</span><span>1</span></div>
            <div className="op-play" aria-hidden />
          </div>
          <p className="op-hint">{guestName ? `${guestName}, tap to play` : "Tap to play"}</p>
        </div>
      );
    case "party":
      return (
        <div {...common}>
          <div className="op-gift">
            <div className="op-gift-lid"><span className="op-bow" /></div>
            <div className="op-gift-box" />
          </div>
          {phase === "opening" && <Confetti />}
          <p className="op-hint">{hint}</p>
        </div>
      );
  }
}

function Confetti() {
  const colors = ["var(--accent)", "var(--accent2)", "var(--gold)", "#ffffff"];
  return (
    <div className="op-confetti" aria-hidden>
      {Array.from({ length: 70 }).map((_, i) => {
        const angle = (Math.random() * 140 - 70) * (Math.PI / 180);
        const dist = 180 + Math.random() * 320;
        return (
          <i key={i} style={{
            background: colors[i % colors.length],
            ["--tx" as string]: `${Math.sin(angle) * dist}px`,
            ["--ty" as string]: `${-Math.cos(angle) * dist}px`,
            ["--r" as string]: `${Math.random() * 720 - 360}deg`,
            ["--d" as string]: `${Math.random() * 0.2}s`,
            width: 6 + Math.random() * 6, height: 10 + Math.random() * 8,
            borderRadius: i % 3 === 0 ? "50%" : "2px",
          }} />
        );
      })}
    </div>
  );
}
