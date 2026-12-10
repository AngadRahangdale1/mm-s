import { useState } from "react";

type Stage = {
  id: string;
  label: string;
  title: string;
  x: string;
  y: string;
  labelClass: string;
};

const STAGES: Stage[] = [
  {
    id: "01",
    label: "Meet & Greet",
    title: "Meet & Greet",
    x: "50%",
    y: "19%",
    labelClass: "-top-7 sm:-top-9 left-1/2 -translate-x-1/2 w-max text-center whitespace-nowrap origin-bottom",
  },
  {
    id: "02",
    label: "Measure &\nEstimate",
    title: "Measure & Estimate",
    x: "76.8%",
    y: "34.5%",
    labelClass: "left-full top-1/2 -translate-y-1/2 ml-2 sm:ml-5 w-max text-left whitespace-pre-line origin-left",
  },
  {
    id: "03",
    label: "Design &\nSelections",
    title: "Design & Selections",
    x: "76.8%",
    y: "65.5%",
    labelClass: "left-full top-1/2 -translate-y-1/2 ml-2 sm:ml-5 w-max text-left whitespace-pre-line origin-left",
  },
  {
    id: "04",
    label: "Production",
    title: "Production",
    x: "50%",
    y: "81%",
    labelClass: "top-full left-1/2 -translate-x-1/2 mt-2.5 sm:mt-4 w-max text-center whitespace-nowrap origin-top",
  },
  {
    id: "05",
    label: "Delivery &\nInstallation",
    title: "Delivery & Installation",
    x: "23.2%",
    y: "65.5%",
    labelClass: "right-full top-1/2 -translate-y-1/2 mr-2 sm:mr-5 w-max text-right whitespace-pre-line origin-right",
  },
  {
    id: "06",
    label: "The Grand\nReveal",
    title: "The Grand Reveal",
    x: "23.2%",
    y: "34.5%",
    labelClass: "right-full top-1/2 -translate-y-1/2 mr-2 sm:mr-5 w-max text-right whitespace-pre-line origin-right",
  },
];

export function ProcessWheel() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="process"
      className="scroll-mt-16 relative flex min-h-dvh items-center overflow-hidden bg-obsidian text-cream"
    >
      <img
        src="/media/process-bg.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/68" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 md:px-8">
        <div
          className="relative mx-auto aspect-square w-full max-w-[19.5rem] sm:max-w-[33rem] md:max-w-[min(42rem,72vh)]"
          onMouseLeave={() => setActive(null)}
        >
          <div className="pointer-events-none absolute inset-[19%] rounded-full border border-stone/40" />
          <div className="pointer-events-none absolute inset-[26.5%] rounded-full border border-dashed border-stone/25" />

          <div className="pointer-events-none absolute inset-[23%] flex flex-col items-center justify-center px-2 text-center">
            <p className="text-[10px] tracking-[0.26em] uppercase text-stone/80 sm:text-xs">Six stages</p>
            <h2 className="mt-2 font-lato text-2xl font-bold tracking-tight text-cream sm:text-4xl md:text-5xl">
              Our Process
            </h2>
            <p className="mt-2 text-[10px] tracking-[0.26em] uppercase text-stone/80 sm:text-xs">One vision</p>
          </div>

          {STAGES.map((stage, index) => {
            const selected = index === active;
            return (
              <div
                key={stage.id}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: stage.x, top: stage.y }}
              >
                <div className="relative">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive((prev) => (prev === index ? null : index))}
                    aria-pressed={selected}
                    aria-label={`Stage ${stage.id}: ${stage.title}`}
                    className={
                      selected
                        ? "grid size-10 scale-115 place-items-center rounded-full border border-stone bg-stone text-xs text-ink transition-all duration-300 sm:size-13 sm:text-sm md:size-15 md:text-base"
                        : "grid size-10 place-items-center rounded-full border border-stone/45 bg-obsidian/85 text-xs text-cream transition-all duration-300 group-hover:scale-115 group-hover:border-stone group-hover:bg-stone group-hover:text-ink sm:size-13 sm:text-sm md:size-15 md:text-base"
                    }
                  >
                    <span className="tabular-nums">{stage.id}</span>
                  </button>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive((prev) => (prev === index ? null : index))}
                    className={`absolute text-[8px] leading-tight tracking-[0.12em] uppercase transition-all duration-300 group-hover:scale-125 group-hover:text-cream sm:text-xs sm:tracking-[0.15em] md:text-sm ${stage.labelClass} ${
                      selected ? "scale-125 text-cream" : "text-stone/80"
                    }`}
                  >
                    {stage.label}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
