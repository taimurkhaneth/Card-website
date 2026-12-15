import { meta, renderInvite } from "../render";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return meta((await params).slug);
}

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ f?: string; phone?: string }> }) {
  const [{ slug }, { f, phone }] = await Promise.all([params, searchParams]);
  return renderInvite(slug, { only: f, phone: !!phone });
}
