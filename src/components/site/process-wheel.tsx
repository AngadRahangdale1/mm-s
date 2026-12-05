import { useState } from "react";

type Stage = {
  id: string;
  label: string;
  title: string;
  copy: string;
  x: string;
  y: string;
  labelClass: string;
};

const STAGES: Stage[] = [
  {
    id: "01",
    label: "Meet & Greet",
    title: "Meet & Greet",
    copy: "We begin with an unhurried conversation around how you live, what inspires you, and what the space needs to hold.",
    x: "50%",
    y: "19%",
    labelClass: "-top-8 left-1/2 -translate-x-1/2 text-center whitespace-nowrap",
  },
  {
    id: "02",
    label: "Measure &\nEstimate",
    title: "Measure & Estimate",
    copy: "Detailed site measurements, structural assessment, and a transparent budget framework aligned with your priorities.",
    x: "76.8%",
    y: "34.5%",
    labelClass: "left-full top-1/2 -translate-y-1/2 ml-2.5 sm:ml-4 text-left whitespace-pre-line",
  },
  {
    id: "03",
    label: "Design &\nSelections",
    title: "Design & Selections",
    copy: "Measured layouts, architectural elevations, and curated samples of stone, walnut, textiles, and lighting.",
    x: "76.8%",
    y: "65.5%",
    labelClass: "left-full top-1/2 -translate-y-1/2 ml-2.5 sm:ml-4 text-left whitespace-pre-line",
  },
  {
    id: "04",
    label: "Production",
    title: "Production",
    copy: "Custom millwork, bespoke furniture crafting, and coordinated technical workflows managed with precision.",
    x: "50%",
    y: "81%",
    labelClass: "top-full left-1/2 -translate-x-1/2 mt-3 text-center whitespace-nowrap",
  },
  {
    id: "05",
    label: "Delivery &\nInstallation",
    title: "Delivery & Installation",
    copy: "Careful on-site assembly, surface finishing, lighting calibration, and styling under close studio supervision.",
    x: "23.2%",
    y: "65.5%",
    labelClass: "right-full top-1/2 -translate-y-1/2 mr-2.5 sm:mr-4 text-right whitespace-pre-line",
  },
  {
    id: "06",
    label: "The Grand\nReveal",
    title: "The Grand Reveal",
    copy: "The finishing touches come together as we hand over a home ready to be lived in.",
    x: "23.2%",
    y: "34.5%",
    labelClass: "right-full top-1/2 -translate-y-1/2 mr-2.5 sm:mr-4 text-right whitespace-pre-line",
  },
];

export function ProcessWheel() {
  const [active, setActive] = useState(0);
  const current = STAGES[active] ?? STAGES[0];

  function step(delta: number) {
    setActive((index) => (index + delta + STAGES.length) % STAGES.length);
  }

  return (
    <section id="process" className="scroll-mt-20 relative overflow-hidden bg-obsidian text-cream">
      <img
        src="/media/process-bg.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/75" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 md:px-8 md:py-28">
        <div className="relative mx-auto aspect-square w-full max-w-[20.5rem] sm:max-w-[29rem] md:max-w-[33rem]">
          <div className="pointer-events-none absolute inset-[19%] rounded-full border border-stone/35" />
          <div className="pointer-events-none absolute inset-[26%] rounded-full border border-dashed border-stone/20" />

          <div className="pointer-events-none absolute inset-[28%] flex flex-col items-center justify-center px-3 text-center">
            <p className="text-[10px] tracking-[0.22em] uppercase text-stone/75 sm:text-xs">Six stages</p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-cream sm:text-5xl">
              Our Process
            </h2>
            <p className="mt-2 text-[10px] tracking-[0.22em] uppercase text-stone/75 sm:text-xs">One vision</p>
          </div>

          {STAGES.map((stage, index) => {
            const selected = index === active;
            return (
              <div
                key={stage.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: stage.x, top: stage.y }}
              >
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    aria-label={`Stage ${stage.id}: ${stage.title}`}
                    className={
                      selected
                        ? "grid size-10 place-items-center rounded-full border border-stone bg-stone text-xs text-ink transition-colors duration-200 sm:size-12 sm:text-sm"
                        : "grid size-10 place-items-center rounded-full border border-stone/45 bg-obsidian/85 text-xs text-cream transition-colors duration-200 hover:border-cream sm:size-12 sm:text-sm"
                    }
                  >
                    <span className="tabular-nums">{stage.id}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    className={`absolute text-[9px] leading-tight tracking-[0.14em] uppercase transition-colors sm:text-[11px] ${stage.labelClass} ${
                      selected ? "text-cream" : "text-stone/75 hover:text-cream"
                    }`}
                  >
                    {stage.label}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {STAGES.map((stage, index) => {
            const selected = index === active;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActive(index)}
                className={
                  selected
                    ? "rounded-full border border-stone bg-stone px-3.5 py-1.5 text-xs tabular-nums text-ink transition-colors"
                    : "rounded-full border border-cream/20 bg-obsidian/70 px-3.5 py-1.5 text-xs tabular-nums text-stone/80 transition-colors hover:border-cream/50 hover:text-cream"
                }
              >
                {stage.id}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-cream/15 bg-obsidian/85 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex justify-end">
            <p className="text-xs tracking-[0.18em] uppercase text-stone/70 tabular-nums">
              Stage {current.id} / 06
            </p>
          </div>
          <h3 className="mt-2 text-2xl font-normal tracking-tight text-cream sm:text-3xl">
            {current.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-stone/85 sm:text-base">{current.copy}</p>
          <div className="mt-6 flex items-center justify-between border-t border-cream/10 pt-4 text-sm text-stone/85">
            <button
              type="button"
              onClick={() => step(-1)}
              className="py-1 transition-colors hover:text-cream"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="py-1 transition-colors hover:text-cream"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
