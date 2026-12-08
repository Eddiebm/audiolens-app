import Link from "next/link";

const USE_CASES = [
  {
    label: "Lectures",
    sub: "Concepts, definitions, study notes",
    href: "/analyze",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80&auto=format&fit=crop",
  },
  {
    label: "Investor calls",
    sub: "Signals, risks, commitments",
    href: "/analyze",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop",
  },
  {
    label: "Sermons & talks",
    sub: "Theme, references, takeaways",
    href: "/analyze",
    img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80&auto=format&fit=crop",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Capture",
    body: "Upload an audio file, record from your mic, or share any browser tab. No software to install.",
  },
  {
    n: "02",
    title: "Transcribe",
    body: "Whisper runs in the cloud. Long recordings split automatically into 75-second chunks.",
  },
  {
    n: "03",
    title: "Analyze",
    body: "AI returns structured notes tuned to your content — key points, action items, risks, or study notes.",
  },
];

export default function Home() {
  return (
    <main>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        {/* B&W photo */}
        <img
          src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1920&q=85&auto=format&fit=crop"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "grayscale(1) brightness(0.55) contrast(1.15)" }}
        />
        {/* gradient to black at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* text */}
        <div className="relative w-full px-6 pb-16 sm:px-12 sm:pb-20">
          <div className="mx-auto max-w-5xl">
            <p className="mb-6 text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
              AudioLens
            </p>
            <h1
              className="text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-[0.92] text-white"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Everything<br />
              you hear,<br />
              <em className="not-italic text-zinc-300">made legible.</em>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-500">
              Transcribe and analyze lectures, YouTube, investor calls, and
              sermons — from any device, without installing anything.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/analyze"
                className="inline-flex h-11 items-center bg-white px-7 text-sm font-semibold text-black transition hover:bg-zinc-100"
              >
                Start analyzing
              </Link>
              <Link
                href="/youtube"
                className="inline-flex h-11 items-center border border-white/25 px-7 text-sm text-zinc-300 transition hover:border-white/50 hover:text-white"
              >
                YouTube mode
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── USE CASES — photo grid ────────────────────────────── */}
      <section className="grid grid-cols-1 sm:grid-cols-3">
        {USE_CASES.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group relative block overflow-hidden"
            style={{ aspectRatio: "4 / 5" }}
          >
            <img
              src={item.img}
              alt={item.label}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              style={{ filter: "grayscale(1) brightness(0.7) contrast(1.1)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h2
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {item.label}
              </h2>
              <p className="mt-1 text-xs text-zinc-500 transition duration-300 group-hover:text-zinc-300">
                {item.sub}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="border-t border-white/[0.06] px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-5xl">
          <p className="mb-12 text-[11px] tracking-[0.25em] text-zinc-600 uppercase">
            How it works
          </p>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n}>
                <p
                  className="mb-3 text-4xl font-bold text-white/10"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {s.n}
                </p>
                <h3 className="text-base font-semibold text-zinc-200">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WIDE IMAGE BREAK ─────────────────────────────────── */}
      <div className="relative h-[40vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80&auto=format&fit=crop"
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-center"
          style={{ filter: "grayscale(1) brightness(0.35) contrast(1.2)" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <p
            className="text-center text-[clamp(1.5rem,4vw,3rem)] font-bold italic text-white/80"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Stop rewinding. Start reading.
          </p>
        </div>
      </div>

    </main>
  );
}
