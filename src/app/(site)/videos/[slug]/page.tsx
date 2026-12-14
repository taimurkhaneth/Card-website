import Link from "next/link";
import { notFound } from "next/navigation";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";
import { VIDEOS, videoBySlug } from "@/lib/videos";
import { VideoPlayer } from "@/components/site/VideoPlayer";
import { VideoCard } from "@/components/site/VideoCard";

export function generateStaticParams() {
  return VIDEOS.map(v => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const v = videoBySlug((await params).slug);
  return v ? { title: `${v.name} video invitation`, description: v.description, openGraph: { images: [v.poster] } } : { title: "Video invitation" };
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const v = videoBySlug((await params).slug);
  if (!v) notFound();
  const s = getSettings();
  const ask = `Hi, I would like the "${v.name}" video invitation personalised for my ${v.occasion.toLowerCase()}.`;
  const order = s.whatsapp ? waLink(s.whatsapp, ask) : "/contact";
  const others = [...VIDEOS.filter(x => x.slug !== v.slug && x.tab === v.tab), ...VIDEOS.filter(x => x.tab !== v.tab)].slice(0, 4);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-5 pt-6 sm:pt-10 pb-20 sm:pb-24">
      <nav className="text-[13px] text-[#4E5E4A] mb-5 sm:mb-8" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <Link href="/designs?f=video" className="hover:underline">Video invitations</Link> <span aria-hidden>/</span> <span aria-current="page">{v.name}</span>
      </nav>

      <div className="grid lg:grid-cols-[minmax(0,440px)_1fr] gap-8 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-24">
          <VideoPlayer v={v} />
        </div>

        <div>
          <p className="text-[12px] sm:text-[12.5px] tracking-[.18em] text-[#4E5E4A]">{`${v.occasion} · Video invitation · ${v.seconds} seconds`.toUpperCase()}</p>
          <h1 className="nr-serif text-[38px] sm:text-[60px] leading-[1.02] mt-2 text-[#2F3B2C]">{v.name}</h1>
          <p className="nr-script text-[28px] sm:text-[34px] text-[#9C7B45] leading-tight mt-1">{v.tagline}</p>
          <p className="text-[16.5px] sm:text-[18px] mt-4 max-w-[52ch] leading-relaxed text-[#3E4D3A]">{v.description}</p>
          <p className="text-[14.5px] mt-3 text-[#4E5E4A]">Music: {v.songs[0].label}{v.songs.length > 1 ? `, or any of the ${v.songs.length - 1} other songs above` : ""}</p>

          <div className="mt-7 rounded-[20px] border border-[#E2D8C2] bg-[#FBF8F2] p-5 sm:p-6">
            <h2 className="nr-serif text-[22px] sm:text-[24px] text-[#2F3B2C]">Made for your event</h2>
            <ol className="mt-3 space-y-2.5 text-[15.5px] text-[#3E4D3A]">
              <li className="flex gap-3"><span className="nr-serif text-[#9C7B45] w-5 shrink-0">1</span>Send us the names, date, time, venue and RSVP number.</li>
              <li className="flex gap-3"><span className="nr-serif text-[#9C7B45] w-5 shrink-0">2</span>We write them into this film{v.songs.length > 1 ? " and set it to the song you choose" : ""}.</li>
              <li className="flex gap-3"><span className="nr-serif text-[#9C7B45] w-5 shrink-0">3</span>You receive the finished video, ready to send on WhatsApp.</li>
            </ol>
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <a href={order} target={s.whatsapp ? "_blank" : undefined} rel="noreferrer" className="flex-1 min-h-[50px] grid place-items-center rounded-[12px] bg-[#2F3B2C] text-[#F8F5EF] font-semibold text-[15px]">Order this video on WhatsApp</a>
              <Link href="/contact" className="flex-1 min-h-[50px] grid place-items-center rounded-[12px] border border-[#2F3B2C] text-[#2F3B2C] font-semibold text-[15px]">Ask a question</Link>
            </div>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-16 sm:mt-20">
          <h2 className="nr-serif text-[28px] sm:text-[34px] text-[#2F3B2C] text-center">More video invitations</h2>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6">{others.map(o => <VideoCard key={o.slug} v={o} compact />)}</div>
        </section>
      )}
    </div>
  );
}
