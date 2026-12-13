/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";
import { SiteNav } from "@/components/home/SiteNav";
import { Journey } from "@/components/home/Journey";
import { InView } from "@/components/home/InView";

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.1, "aria-hidden": true } as const;
const OCCASIONS = [
  { href: "/invitations/wedding", label: "Weddings", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><circle cx="9" cy="14" r="5" /><circle cx="15" cy="14" r="5" /><path d="M10 6l2-3 2 3" /></svg> },
  { href: "/invitations/milad", label: "Islamic", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><path d="M15 3a9 9 0 1 0 6 13A7 7 0 0 1 15 3z" /></svg> },
  { href: "/invitations/birthday", label: "Birthdays", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><rect x="4" y="11" width="16" height="9" rx="1" /><path d="M4 15h16M8 11V8M12 11V7M16 11V8" /></svg> },
  { href: "/invitations/aqiqah", label: "Aqiqah", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><path d="M5 20V11a7 7 0 0 1 14 0v9M3.5 20h17M9 20v-5a3 3 0 0 1 6 0v5" /></svg> },
  { href: "/invitations/baby", label: "Baby & Family", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><circle cx="12" cy="13" r="6" /><circle cx="8" cy="6" r="2.5" /><circle cx="16" cy="6" r="2.5" /></svg> },
  { href: "/invitations/anniversary", label: "Anniversaries", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg> },
  { href: "/invitations/corporate", label: "Corporate", icon: <svg width="28" height="28" viewBox="0 0 24 24" {...ic}><rect x="3" y="8" width="18" height="12" rx="1.5" /><path d="M9 8V5h6v3" /></svg> },
];

const COLLECTIONS = [
  { href: "/invitations/nikah", img: "/home/lily-arch.webp", alt: "An invitation with an A and H monogram framed by an ivory arch", name: "Nikah", line: "Calm, sacred and close to family, with room for a verse of your choice." },
  { href: "/invitations/wedding", img: "/home/vellum-seal.webp", alt: "A vellum invitation over a sage envelope, sealed in gold wax", name: "The full wedding", line: "Dholki to Walima in one invitation, each function with its own details." },
  { href: "/invitations/walima", img: "/home/minimal-botanical.webp", alt: "A minimal invitation with white blossoms and leaves", name: "Walima", line: "A quieter, elegant evening to close the celebrations." },
];

const RASMS = [
  { href: "/invitations/mehndi", img: "/home/mehndi.webp", alt: "Lanterns and marigolds for a Mehndi night", name: "Mehndi", pos: "50% 50%" },
  { href: "/invitations/nikah", img: "/home/lily-arch.webp", alt: "White lilies and a lantern beside an ivory arch", name: "Nikah", pos: "15% 50%" },
  { href: "/invitations/baraat", img: "/home/hero.webp", alt: "A glowing garden archway at night", name: "Baraat", pos: "48% 40%" },
  { href: "/invitations/walima", img: "/home/walima.webp", alt: "Gold leaves on deep sage", name: "Walima", pos: "50% 50%" },
  { href: "/invitations/milad", img: "/home/milad.webp", alt: "A mosque under a crescent moon", name: "Milad", pos: "50% 50%" },
];

const STEPS = [
  { t: "Choose a design", d: "Browse by occasion and style. Open any design and try it with your own names, free.", icon: <svg width="60" height="50" viewBox="0 0 64 54" fill="none" stroke="#4E5E4A" strokeWidth="1.6" aria-hidden="true"><rect x="10" y="6" width="44" height="30" rx="3" /><path d="M4 42h56M24 22l6 6 10-12" /></svg> },
  { t: "Personalise it", d: "Add names, functions, dates and venues in English or Urdu, with music and a photo.", icon: <svg width="60" height="50" viewBox="0 0 64 54" fill="none" stroke="#4E5E4A" strokeWidth="1.6" aria-hidden="true"><path d="M14 46l4-12 26-26 8 8-26 26zM40 12l8 8" /><path d="M44 40c4-4 10-4 14-8" /></svg> },
  { t: "Preview and pay", d: "See the finished invitation on your phone first. Pay once, by bank transfer, JazzCash or Easypaisa.", icon: <svg width="60" height="50" viewBox="0 0 64 54" fill="none" stroke="#4E5E4A" strokeWidth="1.6" aria-hidden="true"><rect x="20" y="4" width="24" height="46" rx="4" /><path d="M28 10h8M29 27l3 3 6-7" /></svg> },
  { t: "Share and track replies", d: "Send one link to a group or a personal link to each family, and watch replies arrive.", icon: <svg width="60" height="50" viewBox="0 0 64 54" fill="none" stroke="#4E5E4A" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="10" width="48" height="34" rx="3" /><path d="M8 12l24 18 24-18" /></svg> },
];

const COMPARE: [string, string, string][] = [
  ["Replies with a headcount for each function", "Yes", "No"],
  ["Separate details for every function", "Yes", "No"],
  ["A personal link for each family", "Yes", "No"],
  ["English and Urdu (Nastaliq)", "Yes", "Rarely"],
  ["Change details after sharing", "Yes", "No"],
  ["One price, paid once", "Yes", "Varies"],
];

const FAQ: [string, string][] = [
  ["Can I try a design before paying?", "Yes. Choose any design, add your names and functions, and preview the finished invitation on your phone. You pay only when you are ready to share it."],
  ["Can I write in Urdu?", "Yes. Names, verses, family details and messages can be written in Urdu Nastaliq, next to English or on their own."],
  ["How do guests reply?", "Each guest opens the invitation and replies in one tap, choosing which functions they will attend and how many people are coming. Every reply appears in your dashboard."],
  ["Can I change something after I have shared the link?", "Yes. Edit a time, a venue or a spelling once, and every link you have already sent shows the update."],
  ["Do you make custom designs?", "Yes. Tell us about your celebration, colours and traditions, and we will design an invitation just for you."],
];

export default async function Home() {
  const [user, s] = [await currentUser(), getSettings()];

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative overflow-hidden bg-[#26301F] text-[#F8F5EF]">
        <img src="/home/hero.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-[28%_45%]" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(38,48,31,.05) 25%, rgba(38,48,31,.62) 100%), linear-gradient(0deg, rgba(38,48,31,.6), transparent 34%), linear-gradient(180deg, rgba(38,48,31,.45), transparent 22%)" }} />
        <SiteNav signedIn={!!user} isAdmin={user?.role === "admin"} />

        <div className="relative z-10 nr-wrap pt-10 lg:pt-6 pb-12 flex justify-center lg:justify-end">
          <div className="nr-glass w-full max-w-[480px] rounded-[28px] px-7 sm:px-11 py-9 sm:py-10 text-center" style={{ animation: "rise 1s cubic-bezier(.2,.7,.2,1) both" }}>
            <img src="/home/logo-full.webp" alt="Noor-e-Rasm" width={190} height={112} className="mx-auto w-[170px] sm:w-[190px] h-auto" />
            <p className="mt-3 text-[11.5px] tracking-[.32em] text-[#F1E2BE]">THE DIGITAL INVITATION STUDIO</p>
            <h1 className="mt-3">
              <span className="block nr-serif text-[38px] sm:text-[46px] leading-[1.1]">Invitations that</span>
              <span className="block nr-script text-[64px] sm:text-[78px] leading-[1.05] text-[#F1E2BE]">Come to Life</span>
            </h1>
            <p className="mt-3 mb-7 text-[16.5px] leading-[1.65] text-[#F1F3EC]">
              Animated invitations for weddings, Milad, Aqiqah, birthdays and every celebration. Your guests open them on their phone, see every detail and reply in one tap.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/designs" className="nr-btn nr-btn-gold">Explore designs</Link>
              <Link href="#journey" className="nr-btn nr-btn-line">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                See it in action
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 nr-wrap pb-9">
          <nav aria-label="Browse by occasion" className="nr-glass-light mx-auto max-w-[1080px] rounded-[18px] text-[#2F3B2C] overflow-x-auto">
            <div className="grid grid-cols-7 min-w-[640px]">
              {OCCASIONS.map((o, n) => (
                <Link key={o.href} href={o.href} className={`group flex flex-col items-center gap-1.5 py-4 px-2 text-center transition-colors hover:bg-white/50 ${n < OCCASIONS.length - 1 ? "border-r border-[rgba(113,129,107,.25)]" : ""}`}>
                  <span className="transition-transform group-hover:-translate-y-0.5">{o.icon}</span>
                  <span className="text-[14px]">{o.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* ───────────── Signature collections ───────────── */}
      <section id="collections" className="relative overflow-hidden scroll-mt-6">
        <img src="/home/leaves-corner.webp" alt="" aria-hidden className="pointer-events-none absolute left-0 bottom-0 w-[240px] h-[200px] object-cover nr-fade-corner-bl" />
        <div className="relative nr-wrap pt-24 pb-24">
          <InView className="flex flex-wrap gap-6 justify-between items-end mb-10">
            <div>
              <p className="nr-script text-[46px] leading-none text-[#6B5A33]">Signature</p>
              <h2 className="nr-serif text-[40px] sm:text-[50px] leading-[1.1]">Celebrate your story</h2>
              <p className="mt-3 text-[17px] text-[#3E4D3A] max-w-[52ch]">Every design can be used for any occasion. Start with a collection, then make it yours.</p>
            </div>
            <Link href="/designs" className="nr-btn nr-btn-outline">See all designs</Link>
          </InView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTIONS.map((c, n) => (
              <InView key={c.href} delay={n * 80}>
                <Link href={c.href} className="nr-zoom block">
                  <div className="overflow-hidden rounded-[12px]"><img src={c.img} alt={c.alt} loading="lazy" className="block w-full h-[340px] object-cover" /></div>
                  <p className="nr-serif text-[23px] mt-4">{c.name}</p>
                  <p className="text-[14.5px] text-[#3E4D3A] mt-1 leading-relaxed">{c.line}</p>
                </Link>
              </InView>
            ))}
            <InView delay={240}>
              <Link href="/contact" className="relative flex flex-col justify-end h-full min-h-[420px] rounded-[12px] overflow-hidden bg-[#34432F] text-[#F8F5EF] p-7">
                <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="absolute right-0 top-0 w-full h-[60%] object-cover opacity-75" style={{ WebkitMaskImage: "linear-gradient(180deg,#000 30%,transparent)", maskImage: "linear-gradient(180deg,#000 30%,transparent)" }} />
                <span className="relative nr-serif text-[28px] leading-[1.15]">Something only yours?</span>
                <span className="relative mt-2 text-[15px] leading-relaxed text-[#E3E8DD]">Tell us about your day, and we will design an invitation around your story, colours and traditions.</span>
                <span className="relative mt-5 font-bold text-[#F1E2BE]">Request a custom design</span>
              </Link>
            </InView>
          </div>
        </div>
      </section>

      {/* ───────────── Heritage ───────────── */}
      <section className="relative overflow-hidden bg-[#2F3B2C] text-[#F8F5EF] lg:h-[640px]">
        <img src="/home/pavilion.webp" alt="A Mughal garden pavilion seen through carved ivory arches" loading="lazy" className="block lg:absolute left-0 top-0 w-full lg:w-[64%] h-[340px] lg:h-full object-cover" />
        <img src="/home/pillar.webp" alt="" aria-hidden loading="lazy" className="hidden lg:block absolute right-0 top-0 w-[22%] h-full object-cover" />
        <div className="relative lg:absolute lg:right-[9%] lg:top-10 lg:bottom-0 mx-auto lg:mx-0 -mt-16 lg:mt-0 w-[calc(100%-48px)] max-w-[460px] rounded-t-[230px] border border-b-0 border-[rgba(232,212,168,.55)] shadow-[0_30px_80px_rgba(0,0,0,.35),inset_0_0_0_10px_rgba(62,77,58,.95),inset_0_0_0_11px_rgba(232,212,168,.35)] flex flex-col items-center justify-center text-center px-10 sm:px-12 pt-16 pb-12"
          style={{ background: "linear-gradient(180deg, rgba(62,77,58,.96), rgba(47,59,44,.98))" }}>
          <p className="text-[12px] tracking-[.3em] leading-[1.8] text-[#E8D4A8]">INSPIRED BY OUR HERITAGE</p>
          <h2 className="nr-serif text-[42px] sm:text-[50px] leading-[1.1] mt-3">Timeless celebrations</h2>
          <p className="mt-4 mb-7 text-[16px] leading-relaxed text-[#E3E8DD]">Arches, jaali, gold leaf and garden florals, drawn from the art of our weddings and made for the phone, in English and Urdu.</p>
          <Link href="/designs?c=Islamic" className="nr-btn bg-[#F8F5EF] text-[#2F3B2C] !rounded-[10px] hover:bg-white">Explore the heritage designs</Link>
        </div>
      </section>

      {/* ───────────── Every rasm ───────────── */}
      <section className="nr-wrap pt-24 pb-20 text-center">
        <InView>
          <p className="nr-script text-[46px] leading-none text-[#6B5A33]">One invitation for</p>
          <h2 className="nr-serif text-[40px] sm:text-[50px] leading-[1.1]">Every rasm of the shaadi</h2>
          <p className="mt-4 mx-auto max-w-[620px] text-[17px] leading-[1.65] text-[#3E4D3A]">Each function gets its own date, time, venue and guest list, all under one design. Send the Mehndi only to your Mehndi guests.</p>
        </InView>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {RASMS.map((r, n) => (
            <InView key={r.name} delay={n * 70} className={n === 4 ? "col-span-2 sm:col-span-1 max-w-[50%] sm:max-w-none mx-auto w-full" : ""}>
              <Link href={r.href} className="nr-zoom block">
                <div className="h-[260px] rounded-t-[130px] rounded-b-[10px] overflow-hidden border border-[#C9B98F] p-1.5 bg-[#FBF8F2]">
                  <img src={r.img} alt={r.alt} loading="lazy" className="w-full h-full object-cover rounded-t-[124px] rounded-b-[6px]" style={{ objectPosition: r.pos }} />
                </div>
                <p className="nr-serif text-[22px] mt-3.5">{r.name}</p>
              </Link>
            </InView>
          ))}
        </div>
      </section>

      {/* ───────────── Live demo ───────────── */}
      <section id="journey" className="relative overflow-hidden text-[#F8F5EF] scroll-mt-6" style={{ background: "radial-gradient(ellipse at 30% 50%, #3E4D3A, #26301F 75%)" }}>
        <img src="/home/leaves-dark-left.webp" alt="" aria-hidden className="pointer-events-none absolute left-0 top-0 w-[380px] h-[270px] object-cover opacity-75 nr-fade-corner-tl" />
        <div className="relative nr-wrap py-24"><Journey /></div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section id="how" className="relative overflow-hidden scroll-mt-6">
        <img src="/home/rose.webp" alt="" aria-hidden className="pointer-events-none hidden md:block absolute left-0 top-0 w-[260px] h-[340px] object-cover nr-fade-corner-tl" />
        <img src="/home/seal-envelope.webp" alt="" aria-hidden className="pointer-events-none hidden md:block absolute right-0 top-0 w-[290px] h-[200px] object-cover nr-fade-corner-tr" />
        <img src="/home/candle.webp" alt="" aria-hidden className="pointer-events-none hidden md:block absolute right-0 bottom-0 w-[220px] h-[270px] object-cover nr-fade-corner-br" />
        <img src="/home/silk.webp" alt="" aria-hidden className="pointer-events-none hidden md:block absolute left-0 bottom-0 w-[230px] h-[200px] object-cover nr-fade-corner-bl" />
        <div className="relative nr-wrap pt-24 pb-24 text-center">
          <InView>
            <h2 className="text-[#4E5E4A]">
              <span className="block nr-serif text-[44px] sm:text-[52px] leading-none">How it all</span>
              <span className="block nr-script text-[66px] sm:text-[84px] leading-[1.15]">Comes Together</span>
            </h2>
            <p className="nr-serif text-[19px] text-[#3E4D3A] max-w-[46ch] mx-auto">From choosing a design to sharing it with every guest, in four simple steps.</p>
            <svg aria-hidden="true" width="120" height="16" viewBox="0 0 120 16" className="mx-auto mt-5 mb-14 text-[#B8955A]"><path d="M4 8h42M74 8h42" stroke="currentColor" /><path d="M60 2l6 6-6 6-6-6z" fill="none" stroke="currentColor" /></svg>
          </InView>
          <ol className="mx-auto max-w-[1080px] grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {STEPS.map((st, n) => (
              <InView as="li" key={st.t} delay={n * 90} className="relative bg-[#FBF8F2] border border-[#D8CBAE] rounded-[22px] px-6 pt-12 pb-8 shadow-[0_0_0_6px_#FBF8F2,0_0_0_7px_#E5DAC2,0_18px_40px_rgba(62,77,58,.08)]">
                <span className="absolute -top-[22px] left-1/2 -ml-[22px] w-11 h-11 rounded-full bg-[#5F6E58] text-[#F8F5EF] nr-serif text-[22px] leading-[44px]">{n + 1}</span>
                <span className="flex justify-center">{st.icon}</span>
                <h3 className="nr-serif text-[21px] mt-4">{st.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3E4D3A]">{st.d}</p>
              </InView>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── More than an e-card ───────────── */}
      <section className="bg-[#3E4D3A] text-[#F8F5EF]">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10 py-20">
          <InView className="text-center mb-10">
            <h2 className="nr-serif text-[38px] sm:text-[44px]">More than an e-card</h2>
            <p className="mt-2 text-[17px] text-[#E3E8DD]">A picture card says when and where. A Noor-e-Rasm invitation also tells you who is coming.</p>
          </InView>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-[16px]">
              <thead>
                <tr>
                  <th scope="col" className="p-4 border-b border-[rgba(232,212,168,.4)] text-left font-normal"><span className="sr-only">Feature</span></th>
                  <th scope="col" className="p-4 border-b border-[rgba(232,212,168,.4)] nr-serif text-[20px] text-[#E8D4A8]">Noor-e-Rasm</th>
                  <th scope="col" className="p-4 border-b border-[rgba(232,212,168,.4)] font-medium text-[#E3E8DD]">Typical e-card</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([f, a, b], n) => (
                  <tr key={f}>
                    <th scope="row" className={`text-left p-4 font-medium ${n < COMPARE.length - 1 ? "border-b border-[rgba(248,245,239,.12)]" : ""}`}>{f}</th>
                    <td className={`text-center p-4 ${n < COMPARE.length - 1 ? "border-b border-[rgba(248,245,239,.12)]" : ""}`}>{a}</td>
                    <td className={`text-center p-4 text-[#C9D1C3] ${n < COMPARE.length - 1 ? "border-b border-[rgba(248,245,239,.12)]" : ""}`}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className="mx-auto max-w-[880px] px-6 md:px-10 pt-24 pb-20 scroll-mt-6">
        <InView><h2 className="nr-serif text-[38px] sm:text-[44px] text-center mb-8">Questions, answered</h2></InView>
        {FAQ.map(([q, a]) => (
          <details key={q} className="border-b border-[#D8CBAE] py-5 px-1">
            <summary className="flex items-center justify-between gap-6 nr-serif text-[20px] sm:text-[21px]">
              {q}
              <svg className="nr-plus shrink-0 text-[#B8955A]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </summary>
            <p className="mt-3 text-[16px] leading-[1.7] text-[#3E4D3A] max-w-[64ch]">{a}</p>
          </details>
        ))}
        <p className="text-center mt-8 text-[15px]"><Link href="/faq" className="underline decoration-[#B8955A] underline-offset-4">More questions</Link></p>
      </section>

      {/* ───────────── Footer ───────────── */}
      <footer className="relative overflow-hidden bg-[#2F3B2C] text-[#F8F5EF]">
        <img src="/home/leaves-dark-left.webp" alt="" aria-hidden className="pointer-events-none absolute left-0 top-0 w-[360px] h-[260px] object-cover opacity-70 nr-fade-corner-tl" />
        <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="pointer-events-none absolute right-0 top-0 w-[360px] h-[260px] object-cover opacity-70 nr-fade-corner-tr" />
        <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 pt-20 pb-9 text-center">
          <img src="/home/logo-full.webp" alt="Noor-e-Rasm" width={260} height={153} className="mx-auto w-[220px] sm:w-[260px] h-auto" />
          <p className="nr-urdu text-[20px] leading-[2] text-[#F1E2BE] mt-1" lang="ur">نورِ رسم</p>
          <p className="mt-3 mb-7 text-[17px] text-[#E3E8DD]">Ready to begin? Try any design free with your own names.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/designs" className="nr-btn nr-btn-gold">Browse designs</Link>
            <a href={waLink(s.whatsapp, "Hi, I have a question about an invitation")} target="_blank" rel="noreferrer" className="nr-btn nr-btn-line">Chat on WhatsApp</a>
          </div>
          <nav aria-label="Footer" className="mt-14 pt-6 border-t border-[rgba(232,212,168,.25)] flex flex-wrap gap-x-7 gap-y-2.5 justify-center text-[14px] text-[#E3E8DD]">
            {[["/invitations/wedding", "Weddings"], ["/invitations/nikah", "Nikah"], ["/invitations/mehndi", "Mehndi"], ["/invitations/baraat", "Baraat"], ["/invitations/walima", "Walima"], ["/invitations/milad", "Milad"], ["/invitations/aqiqah", "Aqiqah"], ["/invitations/birthday", "Birthdays"], ["/pricing", "Pricing"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"]].map(([h, l]) => (
              <Link key={h} href={h} className="hover:text-[#F1E2BE]">{l}</Link>
            ))}
          </nav>
          <p className="mt-5 text-[13px] text-[#C9D1C3]">© {new Date().getFullYear()} Noor-e-Rasm · noorerasm.com</p>
        </div>
      </footer>
    </>
  );
}
