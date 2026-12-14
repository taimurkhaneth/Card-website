"use client";
import { useActionState, useState } from "react";
import Invitation from "@/components/invite/Invitation";
import { FONT_OPTIONS } from "@/components/invite/fonts";
import { demoData } from "@/lib/demo";
import { slugify } from "@/lib/format";
import type { Kind, Layout, Palette, TemplateRow } from "@/lib/types";
import { upsertTemplate, type TemplateFormState } from "@/app/actions/admin";

const LAYOUTS: { v: Layout; l: string; d: string }[] = [
  { v: "mehrab", l: "Mehrab", d: "Arch frame, jaali doors open" },
  { v: "curtain", l: "Darbar", d: "Velvet curtains part, filigree frame" },
  { v: "floral", l: "Floral", d: "Wax-sealed envelope, painted roses" },
  { v: "mehndi", l: "Mehndi", d: "Marigold strings, bright and playful" },
  { v: "modern", l: "Modern", d: "Huge type, film-title opening" },
  { v: "reel", l: "Reel", d: "Customer's photo with slow pan, film leader" },
  { v: "party", l: "Party", d: "Gift box pops, confetti, balloons" },
  { v: "art", l: "Illustrated", d: "Artwork from the illustrated collection (keeps its picture)" },
];
const COLOR_LABELS: [keyof Palette, string][] = [
  ["bg", "Background"], ["surface", "Panels"], ["ink", "Main text"], ["muted", "Soft text"], ["accent", "Accent"], ["accent2", "Second accent"], ["gold", "Ornament"],
];

export function TemplateForm({ t, all }: { t?: TemplateRow; all: TemplateRow[] }) {
  const [state, action, pending] = useActionState<TemplateFormState, FormData>(upsertTemplate, undefined);
  const base = t ?? all[0];
  const [name, setName] = useState(t?.name ?? "");
  const [slug, setSlug] = useState(t?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!t);
  const [layout, setLayout] = useState<Layout>(base.layout);
  const [kind, setKind] = useState<Kind>(t?.kind ?? "wedding");
  const [palette, setPalette] = useState<Palette>(base.palette);
  const [fonts, setFonts] = useState(base.fonts);
  const [previewKey, setPreviewKey] = useState(0);
  const demo = demoData(kind);
  const cats = Array.from(new Set(all.map(x => x.category)));

  function copyFrom(id: string) {
    const src = all.find(x => x.id === id);
    if (!src) return;
    setLayout(src.layout); setPalette(src.palette); setFonts(src.fonts); setKind(src.kind);
  }

  return (
    <div className="grid xl:grid-cols-[minmax(0,1fr)_404px] gap-8">
      <form action={action} className="grid gap-5 min-w-0">
      <input type="hidden" name="id" value={t?.id ?? ""} />
      <input type="hidden" name="layout" value={layout} />
        {!t && (
          <section className="panel p-5">
            <label className="field"><span>Start from an existing design (optional)</span>
              <select className="input" defaultValue="" onChange={e => copyFrom(e.target.value)}>
                <option value="">Choose a design to copy its look</option>
                {all.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
            </label>
          </section>
        )}
        <section className="panel p-5 grid gap-4">
          <h2 className="font-semibold text-lg">Shop listing</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="field"><span>Name</span><input name="name" className="input" required value={name} onChange={e => { setName(e.target.value); if (!slugTouched) setSlug(slugify(e.target.value)); }} /></label>
            <label className="field"><span>Web address</span>
              <div className="flex items-center gap-1"><span className="text-ink-soft text-sm">/designs/</span><input name="slug" className="input" value={slug} onChange={e => { setSlug(e.target.value); setSlugTouched(true); }} /></div>
            </label>
          </div>
          <label className="field"><span>One-line description</span><input name="tagline" className="input" defaultValue={t?.tagline} placeholder="Velvet curtains part on a royal court" /></label>
          <label className="field"><span>Full description</span><textarea name="description" className="input" rows={3} defaultValue={t?.description} /></label>
          <div className="grid sm:grid-cols-3 gap-4">
            <label className="field"><span>Category</span><input name="category" className="input" list="cats" defaultValue={t?.category ?? "Classic"} /><datalist id="cats">{cats.map(c => <option key={c} value={c} />)}</datalist></label>
            <label className="field"><span>Made for</span>
              <select name="kind" className="input" value={kind} onChange={e => setKind(e.target.value as Kind)}>
                <option value="wedding">Weddings</option><option value="birthday">Birthdays</option><option value="event">Other events</option>
              </select>
            </label>
            <label className="field"><span>Format</span>
              <select name="format" className="input" defaultValue={t?.format ?? "static"}>
                <option value="static">Static</option><option value="animated">Animated</option><option value="video">Video</option>
              </select>
            </label>
            <label className="field"><span>Order in shop</span><input name="sort" type="number" className="input" defaultValue={t?.sort ?? 50} /></label>
          </div>
        </section>

        <section className="panel p-5 grid gap-4">
          <h2 className="font-semibold text-lg">Price</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <label className="field"><span>Price (Rs)</span><input name="price_pkr" type="number" min={0} className="input" defaultValue={t?.pricePkr ?? 5000} required /></label>
            <label className="field"><span>Was (Rs)</span><input name="compare_pkr" type="number" min={0} className="input" defaultValue={t?.comparePkr ?? ""} /></label>
            <label className="field"><span>Price ($)</span><input name="price_usd" type="number" min={0} className="input" defaultValue={t?.priceUsd ?? 35} required /></label>
            <label className="field"><span>Was ($)</span><input name="compare_usd" type="number" min={0} className="input" defaultValue={t?.compareUsd ?? ""} /></label>
          </div>
          <div className="flex gap-6 text-[15px]">
            <label className="flex items-center gap-2"><input type="checkbox" name="active" defaultChecked={t?.active ?? true} className="w-4 h-4 accent-anaar" /> Show in shop</label>
            <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={t?.featured ?? false} className="w-4 h-4 accent-anaar" /> Feature on home page</label>
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="font-semibold text-lg mb-4">Layout</h2>
          <div className="grid sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Layout">
            {LAYOUTS.map(l => (
              <button key={l.v} type="button" role="radio" aria-checked={layout === l.v} onClick={() => { setLayout(l.v); setPreviewKey(k => k + 1); }}
                className={`text-left rounded-xl p-3 ring-1 ${layout === l.v ? "ring-2 ring-anaar bg-[#FBF2EE]" : "ring-[#E6D0C9] hover:ring-kohl"}`}>
                <p className="font-semibold">{l.l}</p><p className="text-sm text-ink-soft">{l.d}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="font-semibold text-lg mb-4">Colours</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COLOR_LABELS.map(([k, l]) => (
              <label key={k} className="field">
                <span>{l}</span>
                <div className="flex items-center gap-2">
                  <input type="color" name={k} value={palette[k]} onChange={e => setPalette(p => ({ ...p, [k]: e.target.value }))} className="w-10 h-10 rounded-lg cursor-pointer border border-[#E6D0C9] p-0.5 bg-white" />
                  <input className="input font-mono text-sm !py-2" value={palette[k]} onChange={e => /^#[0-9a-fA-F]{0,6}$/.test(e.target.value) && setPalette(p => ({ ...p, [k]: e.target.value }))} aria-label={`${l} hex`} />
                </div>
              </label>
            ))}
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="font-semibold text-lg mb-4">Fonts</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {([["display", "Headings", "f_display"], ["script", "Names", "f_script"], ["body", "Text", "f_body"]] as const).map(([k, l, n]) => (
              <label key={k} className="field"><span>{l}</span>
                <select name={n} className="input" value={fonts[k]} onChange={e => setFonts(f => ({ ...f, [k]: e.target.value }))}>
                  {Array.from(new Set([fonts[k], ...FONT_OPTIONS[k]])).map(f => <option key={f} value={f} style={{ fontFamily: f }}>{f.split(",")[0].replaceAll("'", "")}</option>)}
                </select>
              </label>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-4 sticky bottom-0 bg-[#F6F2EA]/90 backdrop-blur py-4">
          <button className="btn btn-primary" disabled={pending}>{pending ? "Saving" : t ? "Save design" : "Create design"}</button>
          {state?.error && <p className="text-anaar" role="alert">{state.error}</p>}
          {state?.ok && <p className="text-mehndi" aria-live="polite">Saved. It is live in the shop{t?.active === false ? " once you switch it on" : ""}.</p>}
        </div>
      </form>

      <aside>
        <div className="xl:sticky xl:top-6">
          <div className="phone mx-auto w-[404px] max-w-full">
            <div className="phone-screen h-[min(760px,calc(100svh-120px))] overflow-y-auto overscroll-contain">
              <Invitation key={`${layout}-${kind}-${previewKey}`} mode="editor" template={{ layout, palette, fonts }} content={demo.content} events={demo.events} />
            </div>
          </div>
          <div className="flex justify-center mt-3">
            <button type="button" className="btn btn-ghost btn-sm bg-white" onClick={() => setPreviewKey(k => k + 1)}>Back to top</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
