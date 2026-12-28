"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./phone.css";

/** On laptops and desktops, shows the invitation inside a phone on a backdrop in the card's own colours.
 *  On phones it renders the card full screen, as guests see it. */
export function PhoneStage({ children, stage, top, design, kind, backdrop, site }: {
  children: React.ReactNode;
  stage: string; top: string;
  design?: { slug: string; name: string; fixed?: boolean };
  kind: "demo" | "guest" | "site";
  /** A picture shown softly blurred behind the phone. */
  backdrop?: string;
  /** For invitation websites: the title, and whether it is one of our samples. */
  site?: { title: string; sample: boolean; slug?: string };
}) {
  const [wide, setWide] = useState<boolean | null>(null);
  const [src, setSrc] = useState("");
  const [scale, setScale] = useState(1);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const inFrame = window.self !== window.top;
    const decide = () => setWide(!inFrame && window.innerWidth >= 860 && window.innerHeight >= 560);
    decide();
    const u = new URL(window.location.href); u.searchParams.set("phone", "1");
    setSrc(u.pathname + u.search);
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);

  useEffect(() => {
    if (!wide) return;
    const fit = () => {
      const h = window.innerHeight - (kind === "demo" || site?.sample ? 150 : 90);
      setScale(Math.min(1, Math.max(.55, h / 858)));
    };
    fit(); window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [wide, kind, site?.sample]);

  if (!wide) return <div className={wide === null ? "ps-pending" : ""}>{children}</div>;

  return (
    <div className="ps" style={{ ["--stage" as string]: stage, ["--stage-top" as string]: top }}>
      {backdrop && <div className="ps-back" style={{ backgroundImage: `url(${backdrop})` }} aria-hidden />}
      {site?.sample && (
        <header className="ps-bar">
          <Link href="/" className="ps-brand" aria-label="Noor-e-Rasm home">Noor-e-Rasm</Link>
          <p className="ps-name"><span>Dawatnama</span>{site.title}</p>
          <div className="ps-actions">
            <Link href="/designs?f=sample" className="ps-btn ps-btn-ghost">All samples</Link>
            <Link href={site.slug ? `/order/dawatnama/${site.slug}` : "/contact"} className="ps-btn">Order a Dawatnama like this</Link>
          </div>
        </header>
      )}
      {kind === "demo" && design && (
        <header className="ps-bar">
          <Link href="/" className="ps-brand" aria-label="Noor-e-Rasm home">Noor-e-Rasm</Link>
          <p className="ps-name"><span>Live demo</span>{design.name}</p>
          <div className="ps-actions">
            <Link href={`/designs/${design.slug}`} className="ps-btn ps-btn-ghost">Design details</Link>
            <Link href={design.fixed ? "/contact" : `/start/${design.slug}`} className="ps-btn">{design.fixed ? "Order this design" : "Use this design"}</Link>
          </div>
        </header>
      )}
      <div className="ps-floor" ref={box}>
        <div className="ps-slot" style={{ width: 404 * scale, height: 858 * scale }}>
        <div className="ps-phone" style={{ transform: `scale(${scale})` }}>
          <span className="ps-btn-side l1" aria-hidden /><span className="ps-btn-side l2" aria-hidden /><span className="ps-btn-side r1" aria-hidden />
          <div className="ps-screen">
            {src && <iframe src={src} title={design ? `${design.name} on a phone` : site ? `${site.title} on a phone` : "Invitation on a phone"} allow="autoplay" />}
            <span className="ps-island" aria-hidden />
          </div>
        </div>
        </div>
      </div>
      {(kind === "guest" || (kind === "site" && !site?.sample)) && <p className="ps-foot">Best viewed on your phone · <Link href="/">Noor-e-Rasm</Link></p>}
    </div>
  );
}
