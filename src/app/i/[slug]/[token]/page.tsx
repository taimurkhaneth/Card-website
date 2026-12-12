import { meta, renderInvite } from "../../render";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return meta((await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string; token: string }> }) {
  const { slug, token } = await params;
  return renderInvite(slug, { token });
}
