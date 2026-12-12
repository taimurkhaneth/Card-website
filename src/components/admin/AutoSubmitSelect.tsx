"use client";
export function AutoSubmitSelect({ action, id, name, value, options }: { action: (fd: FormData) => Promise<void>; id: string; name: string; value: string; options: [string, string][] }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <select name={name} defaultValue={value} className="input !py-1.5 !w-auto text-sm" onChange={e => e.currentTarget.form?.requestSubmit()} aria-label={name}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </form>
  );
}
