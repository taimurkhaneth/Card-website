export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="font-display text-[36px] leading-tight">{title}</h1>
        {sub && <p className="text-ink-soft mt-1">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
