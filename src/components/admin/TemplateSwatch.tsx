import type { Palette } from "@/lib/types";

export function TemplateSwatch({ palette }: { palette: Palette }) {
  return (
    <span className="w-10 h-12 rounded-t-full rounded-b-md shrink-0 ring-1 ring-black/10 overflow-hidden grid grid-rows-[1fr_8px]" style={{ background: palette.bg }} aria-hidden>
      <span className="grid place-items-center"><span className="w-3 h-3 rotate-45" style={{ background: palette.gold }} /></span>
      <span className="grid grid-cols-2"><span style={{ background: palette.accent }} /><span style={{ background: palette.accent2 }} /></span>
    </span>
  );
}
