import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-svh grid place-items-center px-6 text-center">
      <div>
        <p className="font-display text-[80px] leading-none text-anaar">404</p>
        <p className="font-display text-3xl mt-3">This page is not here</p>
        <p className="text-ink-soft mt-2">The link may be old, or the card may have been removed.</p>
        <Link href="/" className="btn btn-primary mt-6">Go to the home page</Link>
      </div>
    </div>
  );
}
