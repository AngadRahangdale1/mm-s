import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Menu, Star, X } from "lucide-react";
import { EstimateDialog } from "@/components/site/estimate-dialog";
import { ProcessWheel } from "@/components/site/process-wheel";

const NAV = [
  { href: "#practice", label: "Practice" },
  { href: "#values", label: "Core Values" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#studio", label: "Studio & Team" },
  { href: "#contact", label: "Contact" },
];

const TESTIMONIALS = [
  {
    index: "01",
    quote:
      "Every room feels calm from the moment morning light enters. Monalisa and Shazaib held the entire renovation with complete transparency — no surprises, only thoughtful detail.",
    author: "Ananya & Kabir Mehta",
    project: "Villa · DLF Phase V, Gurugram",
  },
  {
    index: "02",
    quote:
      "They listened to how our family actually lives instead of forcing a template. From custom walnut joinery to the final styling, the handover felt completely effortless.",
    author: "Rohan Kapoor",
    project: "Apartment · Vasant Vihar, New Delhi",
  },
  {
    index: "03",
    quote:
      "Rare to find a studio where creative sensitivity and on-site technical execution live under one roof. Every corner was finished beyond what we imagined.",
    author: "Meera & Siddharth Malhotra",
    project: "Duplex · Greater Kailash, New Delhi",
  },
];

const CORE_VALUES = [
  {
    index: "01",
    title: "Individuality Over Imitation",
    copy: "We believe your home should be a reflection of who you are, not a replica of what is trending. Every design begins with your story.",
  },
  {
    index: "02",
    title: "Purpose Before Ornament",
    copy: "Beauty holds greater meaning when it serves a purpose. We thoughtfully balance visual appeal with the practical rhythms of everyday living.",
  },
  {
    index: "03",
    title: "Timelessness Over Trends",
    copy: "We design beyond fleeting fashions, creating spaces that evolve gracefully with you and remain relevant through the years.",
  },
  {
    index: "04",
    title: "Craftsmanship in the Unseen",
    copy: "True quality lies as much in what you cannot see as in what you can. From concealed joinery to the finest finishes, every detail deserves equal attention.",
  },
  {
    index: "05",
    title: "Transparency Without Compromise",
    copy: "Trust is the foundation of everything we create. We value honest conversations, clear commitments and accountability throughout the journey.",
  },
  {
    index: "06",
    title: "Emotion Beyond Aesthetics",
    copy: "A beautifully designed space should do more than impress — it should evoke emotions, nurture connections and make coming home your favourite part of the day.",
  },
];

const TEAM = [
  {
    name: "Monalisa Saha",
    role: "CO-FOUNDER & CREATIVE DIRECTOR",
    copy: "Leading spatial conceptualization, aesthetic direction, and bespoke interior identity.",
  },
  {
    name: "Shazaib Akram",
    role: "CO-FOUNDER & TECHNICAL DIRECTOR",
    copy: "Directing architectural detailing, technical workflows, and turnkey on-site execution.",
  },
];

const SERVICES = [
  {
    index: "01",
    title: "Design & Space Planning",
    copy: "We create thoughtfully designed, personalized interiors that seamlessly blend aesthetics, functionality and your lifestyle.",
    image: "/media/window-seat.jpg",
    alt: "Daylight living room with linen sofa beside a tall garden window and oak frames",
  },
  {
    index: "02",
    title: "Turnkey Interior Execution",
    copy: "From material selection and customized furniture to on-site execution, we manage every detail with precision, quality and transparency.",
    image: "/media/kitchen.jpg",
    alt: "Walnut kitchen cabinetry with a pale stone island and oak stools",
  },
  {
    index: "03",
    title: "Bespoke Furniture & Interior Styling",
    copy: "From customized furniture and curated materials to lighting, textures and décor, we bring character and individuality to every corner.",
    image: "/media/evening-room.jpg",
    alt: "Curated living room with bespoke seating, stone coffee table, and warm shelving",
  },
];

const WORK = [
  {
    index: "01",
    title: "The Window Room",
    kind: "Daylight living",
    meta: "Garden house · 11 weeks",
    image: "/media/window-seat.jpg",
    alt: "A quiet living room with a linen sofa, oak floor, and a wall of garden windows",
  },
  {
    index: "02",
    title: "Evening Hall",
    kind: "Gathering room",
    meta: "Wood and stone · 14 weeks",
    image: "/media/evening-room.jpg",
    alt: "Evening living room with a walnut feature wall, cream sofa, and stone coffee table",
  },
  {
    index: "03",
    title: "Walnut Bench",
    kind: "Entry study",
    meta: "Materials · 6 weeks",
    image: "/media/walnut-stone.jpg",
    alt: "Close view of walnut slat wall and a thick limestone floating bench",
  },
  {
    index: "04",
    title: "Morning Kitchen",
    kind: "Turnkey kitchen",
    meta: "Apartment · 9 weeks",
    image: "/media/kitchen.jpg",
    alt: "Quiet kitchen in walnut and limestone with sculptural oak stools",
  },
  {
    index: "05",
    title: "Limewash Bath",
    kind: "Bathing room",
    meta: "House · 8 weeks",
    image: "/media/bath.jpg",
    alt: "Freestanding limestone tub in a limewashed bathing room with a walnut vanity",
  },
];

export function Landing() {
  const [phase, setPhase] = useState<"intro" | "leaving" | "done">("intro");
  const [pct, setPct] = useState(0);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [estimate, setEstimate] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const workRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const signatureVideoRef = useRef<HTMLVideoElement>(null);
  const skipped = useRef(false);

  function dismissIntro() {
    skipped.current = true;
    setPhase("done");
  }

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("done");
      setPct(100);
      return;
    }
    let frame = 0;
    let timer = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      if (skipped.current) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setPct(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else timer = window.setTimeout(() => {
        if (!skipped.current) setPhase("leaving");
      }, 180);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  useEffect(() => {
    const video = videoRef.current;
    const signatureVideo = signatureVideoRef.current;
    if (phase !== "done") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      video?.pause();
      signatureVideo?.pause();
      return;
    }
    video?.play().catch(() => { });
    signatureVideo?.play().catch(() => { });
  }, [phase]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <div className="bg-paper text-ink font-normal">
      {phase !== "done" && (
        <div
          className={
            phase === "leaving"
              ? "intro-out fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper px-6 text-ink"
              : "fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper px-6 text-ink"
          }
          onAnimationEnd={(event) => {
            if (event.animationName === "iris") setPhase("done");
          }}
        >
          <p className="eyebrow text-muted">Mishaye Studio</p>
          <p className="mt-6 text-7xl font-normal tabular-nums tracking-tight md:text-8xl">{pct}%</p>
          <div className="mt-6 h-px w-40 bg-line" />
          <p className="eyebrow mt-5 text-muted">Composing the room</p>
          <button
            type="button"
            onClick={dismissIntro}
            className="absolute bottom-10 eyebrow text-muted"
          >
            Skip
          </button>
        </div>
      )}

      <header
        className={
          solid || menu
            ? "fixed inset-x-0 top-0 z-40 border-b border-line bg-paper text-ink transition-colors duration-300"
            : "fixed inset-x-0 top-0 z-40 text-cream transition-colors duration-300"
        }
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5 sm:gap-3">
            <span className="relative block h-7 w-9 shrink-0 sm:h-8 sm:w-10">
              <img
                src="/media/brand-mark-cream.png"
                alt=""
                width={330}
                height={256}
                aria-hidden
                className={
                  solid || menu
                    ? "absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300"
                    : "absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-300"
                }
              />
              <img
                src="/media/brand-mark-ink.png"
                alt=""
                width={330}
                height={256}
                aria-hidden
                className={
                  solid || menu
                    ? "absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-300"
                    : "absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300"
                }
              />
            </span>
            <span className="text-sm font-normal tracking-wider uppercase sm:text-base">
              Mishaye Studio
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-normal">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEstimate(true)}
              className={
                solid
                  ? "hidden rounded-full bg-ink px-4 py-2 text-sm font-normal text-cream md:inline-flex"
                  : "hidden rounded-full bg-cream px-4 py-2 text-sm font-normal text-ink md:inline-flex"
              }
            >
              Estimate
            </button>
            <button
              type="button"
              className={
                solid || menu
                  ? "grid size-11 place-items-center rounded-full border border-line md:hidden"
                  : "grid size-11 place-items-center rounded-full border border-cream/50 md:hidden"
              }
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((value) => !value)}
            >
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-30 flex flex-col bg-paper px-6 pt-24 text-ink md:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
              className="border-b border-line py-4 text-3xl font-normal tracking-tight"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              setEstimate(true);
            }}
            className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-cream"
          >
            <span className="eyebrow">Calculate the estimate</span>
            <span className="grid size-11 place-items-center rounded-full bg-cream text-ink">
              <ArrowRight className="size-4" />
            </span>
          </button>
        </div>
      )}

      <main id="top">
        <section className="relative flex min-h-dvh items-end overflow-hidden bg-ink text-cream md:items-center">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/media/room.mp4"
            poster="/media/poster.jpg"
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          />
          <div className="hero-veil absolute inset-0" />
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pb-20 pt-28 text-center md:pb-16">
            <p className="eyebrow">Interior design & turnkey renovation</p>
            <h1 className="mt-7">
              <span className="sr-only">Mishaye Studio</span>
              <img
                src="/media/hero-wordmark.png"
                alt="Mishaye Studio"
                width={1038}
                height={402}
                className="mx-auto h-auto w-48 sm:w-56 md:w-72"
              />
            </h1>
            <p className="mt-7 max-w-md text-lg font-normal text-cream/90">
              We Create Experience That Inspire
            </p>
            <button
              type="button"
              onClick={() => setEstimate(true)}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-cream py-2 pl-5 pr-2 text-ink"
            >
              <span className="eyebrow">Calculate the estimate</span>
              <span className="grid size-11 place-items-center rounded-full bg-ink text-cream">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </button>
            <a href="#practice" className="mt-14 inline-flex flex-col items-center gap-3">
              <span className="eyebrow text-cream/80">Scroll</span>
              <span className="block h-10 w-px bg-cream/70" />
            </a>
          </div>
        </section>

        <section id="practice" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
          <Reveal>
            <p className="eyebrow text-muted">What we do</p>
            <h2 className="chapter mt-5 max-w-3xl">
              We don’t just design spaces — we give your everyday life a beautiful place to unfold.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-20 md:mt-24">
            {SERVICES.map((service, index) => (
              <Reveal key={service.index}>
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <p className="eyebrow text-muted">{service.index}</p>
                    <h3 className="mt-3 text-4xl font-normal tracking-tight">{service.title}</h3>
                    <p className="mt-4 max-w-md text-ink-soft">{service.copy}</p>
                  </div>
                  <img
                    src={service.image}
                    alt={service.alt}
                    className={
                      index % 2 === 1
                        ? "aspect-[4/3] w-full object-cover md:order-1"
                        : "aspect-[4/3] w-full object-cover"
                    }
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="values" className="scroll-mt-20 relative overflow-hidden bg-obsidian py-24 text-cream md:py-32">
          <img
            src="/media/brand-mark-watermark.png"
            alt=""
            width={773}
            height={600}
            aria-hidden
            className="pointer-events-none absolute -right-14 top-10 w-[26rem] select-none opacity-95 sm:w-[34rem] md:right-4 md:w-[42rem]"
          />
          <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-8">
            <Reveal>
              <p className="eyebrow text-stone/75">Principles</p>
              <h2 className="chapter mt-4 max-w-2xl text-cream">Our Core Values</h2>
              <p className="mt-4 max-w-xl text-stone/80">
                Principles that guide every proportion, joint, and surface we shape.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
              {CORE_VALUES.map((val) => (
                <Reveal key={val.index}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-walnut/40 bg-obsidian/70 p-8 transition-colors hover:border-walnut">
                    <div>
                      <p className="eyebrow text-stone/70">{val.index}</p>
                      <h3 className="mt-4 text-xl font-normal uppercase tracking-tight text-cream">
                        {val.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-stone/80">{val.copy}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ProcessWheel />

        <section id="work" className="scroll-mt-20 py-24 md:py-32">
          <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6 md:px-8">
            <Reveal>
              <p className="eyebrow text-muted">Selected work</p>
              <h2 className="chapter mt-4 max-w-xl">Recent rooms</h2>
            </Reveal>
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                aria-label="Previous rooms"
                onClick={() =>
                  workRef.current?.scrollBy({
                    left: -workRef.current.clientWidth * 0.8,
                    behavior: "smooth",
                  })
                }
                className="grid size-11 place-items-center rounded-full border border-line"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next rooms"
                onClick={() =>
                  workRef.current?.scrollBy({
                    left: workRef.current.clientWidth * 0.8,
                    behavior: "smooth",
                  })
                }
                className="grid size-11 place-items-center rounded-full border border-line"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
          <div
            ref={workRef}
            className="work-row mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:px-8"
          >
            {WORK.map((project) => (
              <article key={project.title} className="work-card shrink-0 snap-start">
                <img src={project.image} alt={project.alt} className="aspect-[16/10] w-full object-cover" />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="eyebrow text-muted">{project.index}</p>
                    <h3 className="mt-1 text-2xl font-normal tracking-tight">{project.title}</h3>
                  </div>
                  <p className="text-right text-sm text-muted">
                    {project.kind}
                    <span className="mt-1 block">{project.meta}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-20 border-t border-line bg-paper py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6 md:px-8">
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow text-muted">Client voices</p>
                  <h2 className="chapter mt-4 max-w-2xl">Testimonials</h2>
                  <p className="mt-4 max-w-xl text-ink-soft">
                    Words from the homes we have shaped across Delhi NCR.
                  </p>
                </div>
                <div className="inline-flex w-fit items-center gap-3 rounded-full border border-line bg-cream/75 px-5 py-2.5">
                  <span className="text-sm tabular-nums text-ink">5.0</span>
                  <span className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-3.5 fill-walnut text-walnut" aria-hidden />
                    ))}
                  </span>
                  <span className="h-3.5 w-px bg-line" aria-hidden />
                  <span className="text-xs uppercase tracking-wider text-muted">Google Reviews</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="mt-12 md:mt-16">
              <figure className="rounded-2xl border border-line bg-cream/85 p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-paper text-sm tracking-wider text-ink">
                      PM
                    </span>
                    <div>
                      <p className="text-base text-ink">Priya Mishra</p>
                      <p className="mt-0.5 text-xs text-muted">Verified Google Review · 5 months ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-4 fill-walnut text-walnut" aria-hidden />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-6 max-w-4xl text-lg leading-relaxed font-normal text-ink sm:text-xl">
                  “I had an amazing experience with Mishaye Studio. The interior design they
                  provided completely transformed my space, and I couldn’t be happier. Highly
                  recommended!”
                </blockquote>
              </figure>
            </Reveal>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <Reveal key={item.index}>
                  <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-cream/70 p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <p className="eyebrow text-muted">{item.index}</p>
                        <span className="flex items-center gap-1" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, starIndex) => (
                            <Star key={starIndex} className="size-3 fill-walnut text-walnut" aria-hidden />
                          ))}
                        </span>
                      </div>
                      <blockquote className="mt-5 text-base leading-relaxed font-normal text-ink-soft sm:text-lg">
                        “{item.quote}”
                      </blockquote>
                    </div>
                    <figcaption className="mt-8 border-t border-line pt-4">
                      <p className="text-sm text-ink">{item.author}</p>
                      <p className="mt-1 text-xs text-muted">{item.project}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" className="scroll-mt-20 relative overflow-hidden border-t border-cream/10 bg-obsidian text-cream">
          <img
            src="/media/brand-mark-watermark.png"
            alt=""
            width={773}
            height={600}
            aria-hidden
            className="pointer-events-none absolute -right-14 top-20 w-[26rem] select-none opacity-95 sm:w-[34rem] md:right-4 md:w-[42rem]"
          />
          <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
            <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
              <Reveal>
                <p className="eyebrow text-stone/75">The studio</p>
                <h2 className="chapter mt-4 text-cream">
                  Thoughtfully envisioned. Meticulously realized.
                </h2>
                <p className="mt-6 text-stone/85">
                  At Mishaye Studio, we believe exceptional interiors are not merely designed — they
                  are thoughtfully composed around the lives they inhabit.
                </p>
                <p className="mt-4 text-stone/85">
                  We undertake a curated selection of projects, allowing each to receive our
                  undivided attention, creative exploration and meticulous detailing. From spatial
                  proportions and the interplay of light to material authenticity, every decision is
                  guided by intention.
                </p>
                <p className="mt-4 text-stone/85">
                  With an integrated approach to design, technical detailing and turnkey execution,
                  we carry a singular vision from the first conversation to the final handover.
                </p>
                <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                  <Stat value="08+" label="Projects Realized" />
                  <Stat value="11+" label="Years of Collective Experience" />
                  <Stat value="03" label="Disciplines. One Vision." />
                </dl>
              </Reveal>
              <img
                src="/media/evening-room.jpg"
                alt="Cream seating and a walnut wall in an evening living room"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="mt-20 border-t border-cream/10 pt-16 md:mt-28 md:pt-20">
              <Reveal>
                <p className="eyebrow text-stone/75">Leadership</p>
                <h3 className="chapter mt-3 text-cream">Our Team</h3>
              </Reveal>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {TEAM.map((member) => (
                  <Reveal key={member.name}>
                    <div className="rounded-2xl border border-walnut/40 bg-obsidian/70 p-8 transition-colors hover:border-walnut">
                      <p className="eyebrow text-stone/70">{member.role}</p>
                      <h4 className="mt-3 text-3xl font-normal tracking-tight text-cream">{member.name}</h4>
                      <p className="mt-3 text-stone/80">{member.copy}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-20 border-t border-cream/10 pt-16 md:mt-28 md:pt-24">
              <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
                <Reveal className="md:col-span-5">
                  <div className="mx-auto max-w-sm md:mx-0">
                    <div className="aspect-[4/5] w-full overflow-hidden border border-cream/15 bg-obsidian">
                      <video
                        ref={signatureVideoRef}
                        src="/media/studio-signature.mp4"
                        poster="/media/studio-signature-poster.jpg"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label="Mishaye Studio animated identity mark"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-stone/70">
                      <span className="eyebrow">Atelier Mark</span>
                      <span className="text-xs">Monograph · Delhi NCR</span>
                    </div>
                  </div>
                </Reveal>
                <Reveal className="md:col-span-7">
                  <p className="eyebrow text-stone/75">Studio signature</p>
                  <h3 className="chapter mt-4 max-w-xl text-cream">
                    Spaces composed to hold stillness long after handover.
                  </h3>
                  <p className="mt-5 max-w-lg text-stone/85">
                    Every Mishaye project carries one unbroken standard — from measured elevation
                    and bespoke millwork to the quiet finality of how morning light meets stone.
                  </p>
                  <dl className="mt-10 divide-y divide-cream/15 border-y border-cream/15">
                    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <dt className="eyebrow text-stone/70">Identity</dt>
                      <dd className="text-sm text-stone/85">Bespoke residential & commercial interiors</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <dt className="eyebrow text-stone/70">Delivery</dt>
                      <dd className="text-sm text-stone/85">Design, technical detailing & turnkey handover</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <dt className="eyebrow text-stone/70">Presence</dt>
                      <dd className="text-sm text-stone/85">Based in Delhi NCR. Consultations by appointment</dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 relative overflow-hidden bg-ink text-cream">
          <img
            src="/media/walnut-stone.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-end md:gap-16 md:px-8 md:py-28">
            <div>
              <p className="eyebrow text-cream/70">Let’s talk</p>
              <h2 className="chapter mt-4">
                More than a space.
                <span className="block">A little more you.</span>
              </h2>
              <p className="mt-6 max-w-md text-cream/85">
                Tell us what home feels like to you. The little details, the big dreams, and
                everything in between. We’ll turn them into a space you belong to.
              </p>
              <button
                type="button"
                onClick={() => setEstimate(true)}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-cream py-2 pl-5 pr-2 text-ink"
              >
                <span className="eyebrow">Calculate the estimate</span>
                <span className="grid size-11 place-items-center rounded-full bg-ink text-cream">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </button>

              <div className="mt-12 space-y-5 border-t border-cream/20 pt-8 text-sm text-cream/90">
                <div>
                  <p className="eyebrow text-cream/60">Where we create</p>
                  <p className="mt-1 text-base font-normal">Delhi NCR, India</p>
                </div>
                <div>
                  <p className="eyebrow text-cream/60">Let’s talk</p>
                  <div className="mt-1 flex flex-col gap-1 text-base">
                    <a href="tel:+918130086446" className="hover:underline">+91 8130086446</a>
                  </div>
                </div>
                <div>
                  <p className="eyebrow text-cream/60">Write to us</p>
                  <p className="mt-1 text-base">
                    <a href="mailto:hello@mishayestudio.com" className="hover:underline">hello@mishayestudio.com</a>
                  </p>
                </div>
                <div>
                  <p className="eyebrow text-cream/60">Follow our journey</p>
                  <div className="mt-1 flex flex-col gap-1 text-base">
                    <a href="https://instagram.com/mishaye.studio" target="_blank" rel="noreferrer" className="hover:underline">
                      Instagram — @mishaye.studio
                    </a>
                    <a href="https://www.mishayestudio.com" target="_blank" rel="noreferrer" className="hover:underline">
                      www.mishayestudio.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {sent ? (
              <div className="flex items-end">
                <p className="chapter">Received. We’ll reply within two working days.</p>
              </div>
            ) : (
              <form
                className="flex flex-col justify-end gap-3.5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget);
                  const entry = {
                    name: String(data.get("name") || ""),
                    contact: String(data.get("contact") || ""),
                    location: String(data.get("location") || ""),
                    note: String(data.get("note") || ""),
                    at: new Date().toISOString(),
                  };
                  const key = "mishaye-notes";
                  let prev: unknown[] = [];
                  try {
                    const parsed = JSON.parse(localStorage.getItem(key) || "[]") as unknown;
                    if (Array.isArray(parsed)) prev = parsed;
                  } catch {
                    prev = [];
                  }
                  localStorage.setItem(key, JSON.stringify([entry, ...prev].slice(0, 20)));

                  setSubmitting(true);
                  try {
                    await fetch("https://api.web3forms.com/submit", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                      },
                      body: JSON.stringify({
                        access_key: "9b223c12-7628-4ec7-b90b-2add39846fe2",
                        name: entry.name,
                        contact: entry.contact,
                        location: entry.location,
                        message: entry.note,
                        from_name: "Mishaye Studio Website",
                        subject: `New Project Inquiry from ${entry.name} - MISHAYE STUDIO`,
                      }),
                    });
                  } catch (err) {
                    console.error("Web3Forms submission error:", err);
                  } finally {
                    setSubmitting(false);
                    setSent(true);
                  }
                }}
              >
                <label>
                  <span className="sr-only">Your name</span>
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    autoComplete="name"
                    className="w-full rounded-full border border-cream/25 bg-ink/55 px-5 py-3.5 text-sm text-cream placeholder:text-cream/60"
                  />
                </label>
                <label>
                  <span className="sr-only">Email / Contact number</span>
                  <input
                    name="contact"
                    type="text"
                    required
                    placeholder="Email / Contact number"
                    className="w-full rounded-full border border-cream/25 bg-ink/55 px-5 py-3.5 text-sm text-cream placeholder:text-cream/60"
                  />
                </label>
                <label>
                  <span className="sr-only">Project location</span>
                  <input
                    name="location"
                    type="text"
                    required
                    placeholder="Project location"
                    className="w-full rounded-full border border-cream/25 bg-ink/55 px-5 py-3.5 text-sm text-cream placeholder:text-cream/60"
                  />
                </label>
                <label>
                  <span className="sr-only">What does your dream home look like? (optional)</span>
                  <textarea
                    name="note"
                    rows={4}
                    placeholder="What does your dream home look like? (optional)"
                    className="w-full resize-none rounded-2xl border border-cream/25 bg-ink/55 px-5 py-4 text-sm text-cream placeholder:text-cream/60"
                  />
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex w-full items-center justify-between rounded-full bg-cream px-6 py-4 text-ink disabled:opacity-70"
                >
                  <span className="eyebrow">{submitting ? "Sending..." : "Let’s make it yours"}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-8">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <img
                  src="/media/brand-mark-ink.png"
                  alt=""
                  width={330}
                  height={256}
                  aria-hidden
                  className="h-9 w-auto shrink-0 object-contain"
                />
                <span className="text-lg font-normal tracking-tight uppercase text-ink">
                  MISHAYE STUDIO
                </span>
              </a>
              <p className="mt-3 text-sm text-ink-soft">
                Interior design & turnkey renovation.
              </p>
              <p className="mt-2 text-xs text-muted">
                Delhi NCR, India
              </p>
            </div>
            <div>
              <p className="eyebrow text-muted">Contact Numbers</p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-ink-soft">
                <a href="tel:+918130086446" className="hover:text-ink hover:underline">
                  +91 8130086446
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-muted">Email & Web</p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-ink-soft">
                <a href="mailto:hello@mishayestudio.com" className="hover:text-ink hover:underline">
                  hello@mishayestudio.com
                </a>
                <a
                  href="https://www.mishayestudio.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink hover:underline"
                >
                  www.mishayestudio.com
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-muted">Instagram & Location</p>
              <div className="mt-3 flex flex-col gap-1 text-sm text-ink-soft">
                <a
                  href="https://instagram.com/mishaye.studio"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink hover:underline"
                >
                  @mishaye.studio
                </a>
                <span className="text-muted">Delhi NCR, India</span>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} MISHAYE STUDIO. All rights reserved.</p>
            <p>Interior design & turnkey renovation</p>
          </div>
        </div>
      </footer>

      <EstimateDialog open={estimate} onOpenChange={setEstimate} />

      {phase === "done" && !menu && !estimate && (
        <a
          href="https://wa.me/918130086446?text=Hello%20Mishaye%20Studio%2C%20I%27d%20like%20to%20discuss%20an%20interior%20project."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp Business"
          title="Chat with Mishaye Studio on WhatsApp"
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-stone/35 bg-ink text-cream shadow-lg transition-transform duration-200 hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-5"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.51 2 2 6.48 2 12c0 1.94.55 3.79 1.59 5.39L2.5 22l4.74-1.24A10.03 10.03 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2Zm5.84 14.12c-.25.7-1.45 1.33-2 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.17 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
          </svg>
        </a>
      )}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-cream/15 pt-4">
      <dt className="text-4xl font-normal tabular-nums tracking-tight text-cream md:text-5xl">{value}</dt>
      <dd className="mt-2 text-sm text-stone/75">{label}</dd>
    </div>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${on ? " is-in" : ""}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
