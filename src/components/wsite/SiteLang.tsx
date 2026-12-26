"use client";
/* English / Urdu switch for every invitation website. In Urdu, each line of text on the page is looked up in
   the dictionary (or matched by a rule for names, dates and times) and shown in Nastaliq, right to left. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { UR_DICT, UR_RULES } from "@/lib/sites/urdu";
import "@fontsource/noto-nastaliq-urdu/400.css";
import "./lang.css";

const TAGS = "p,h1,h2,h3,h4,dt,dd,label,legend,button,a,li,figcaption,span,output,strong,em";
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

export function toUrdu(text: string, names: Record<string, string>): string | null {
  const t = norm(text);
  if (!t || !/[A-Za-z]/.test(t)) return null;
  if (names[t]) return names[t];
  if (UR_DICT[t]) return UR_DICT[t];
  for (const [re, fn] of UR_RULES) {
    const m = t.match(re);
    if (m) { const r = fn(m, (s: string) => toUrdu(s, names) ?? names[s] ?? s, names); if (r) return r; }
  }
  return null;
}

/** Translate everything under root. Elements already in Urdu are kept unless React changed their words. */
function translate(root: HTMLElement, names: Record<string, string>, miss?: Set<string>) {
  const els = root.querySelectorAll<HTMLElement>(TAGS);
  els.forEach(el => {
    if (el.closest("[data-ur-skip]")) return;
    const parent = el.parentElement?.closest<HTMLElement>("[data-ur]");
    if (parent && parent !== el && root.contains(parent)) return;
    const text = norm(el.textContent ?? "");
    if (el.dataset.ur && text === el.dataset.urOut) return;
    // Only whole lines: skip elements that contain other block-level lines.
    if (el.querySelector("p,h1,h2,h3,h4,dt,dd,li,label,legend,button,figcaption,dl,div,ul,ol,form,fieldset,section,svg,img,textarea,select")) return;
    // A line built from separate pieces (a name and a date, say) is translated piece by piece,
    // unless it is one word split into letters, like an animated name.
    const own = [...el.childNodes].some(n => n.nodeType === 3 && /[A-Za-z]/.test(n.nodeValue ?? ""));
    const leaves = [...el.querySelectorAll("*")].filter(c => !c.children.length && /[A-Za-z]/.test(c.textContent ?? ""));
    if (!own && leaves.length > 1 && norm(el.getAttribute("aria-label") ?? "") !== text) return;
    const out = toUrdu(text, names);
    if (!out) { if (miss && /[A-Za-z]{2}/.test(text)) miss.add(text); return; }
    const nodes: Text[] = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) nodes.push(w.currentNode as Text);
    if (!nodes.length) return;
    nodes.forEach((n, i) => { n.nodeValue = i === 0 ? out : ""; });
    el.dataset.ur = "1"; el.dataset.urOut = norm(out);
    el.setAttribute("lang", "ur"); el.setAttribute("dir", "rtl");
    // Nastaliq letters stand much taller than English ones at the same size, so big display lines (names,
    // titles) are drawn smaller in Urdu; that keeps them inside their boxes and in line with the rest.
    if (!el.dataset.urFs) {
      const fs = parseFloat(getComputedStyle(el).fontSize) || 16;
      el.dataset.urFs = String(fs);
      if (fs > 26) { el.style.fontSize = `${Math.round(Math.max(24, fs * 0.6))}px`; el.style.lineHeight = "1.9"; }
      else if (fs > 18) el.style.fontSize = `${Math.round(fs * 0.86)}px`;
    }
  });
}

export default function SiteLang({ names, sample, children }: { names: Record<string, string>; sample?: boolean; children: ReactNode }) {
  const [lang, setLang] = useState<"en" | "ur">("en");
  const box = useRef<HTMLDivElement>(null);
  const [inPhone, setInPhone] = useState(false);
  useEffect(() => { try { if (localStorage.getItem("nr-lang") === "ur") setLang("ur"); } catch { /* private mode */ } setInPhone(window.self !== window.top); }, []);
  useEffect(() => {
    const root = box.current; if (!root || lang !== "ur") return;
    const miss = process.env.NODE_ENV !== "production" ? new Set<string>() : undefined;
    let raf = 0;
    const run = () => { raf = 0; obs.disconnect(); translate(root, names, miss); obs.observe(root, { subtree: true, childList: true, characterData: true }); };
    const obs = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(run); });
    run();
    if (miss) (window as unknown as { __urMiss: () => string[] }).__urMiss = () => [...miss];
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [lang, names]);
  const pick = (l: "en" | "ur") => { setLang(l); try { localStorage.setItem("nr-lang", l); } catch { /* ignore */ } };
  return (
    <>
      <div ref={box} key={lang} className={lang === "ur" ? "ur-on" : undefined}>{children}</div>
      {sample && <div className={`nr-mark ${inPhone ? "in-phone" : ""}`} aria-hidden data-ur-skip><span>Sample · noorerasm.com</span></div>}
      <div className={`nr-lang ${inPhone ? "in-phone" : ""}`} role="group" aria-label="Language" data-ur-skip>
        <button className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => pick("en")}>English</button>
        <button className={lang === "ur" ? "on" : ""} aria-pressed={lang === "ur"} onClick={() => pick("ur")} lang="ur">اردو</button>
      </div>
    </>
  );
}
