import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import {
  composeEstimate,
  CONSULTING_RATE,
  DESIGN_RATE,
  FINISH_LABEL,
  money,
  PACKAGE_RATE,
  ROOM_LABEL,
  SCOPE_LABEL,
  type EstimateInput,
  type Finish,
  type RoomKind,
  type Scope,
} from "@/lib/estimate";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ROOMS: { id: RoomKind; note: string }[] = [
  { id: "apartment", note: "A sequence of rooms in one home" },
  { id: "duplex", note: "Residence spread across two floors" },
  { id: "villa", note: "Premium independent residence" },
  { id: "farmhouse", note: "Spacious residence with surrounding land" },
];

const SCOPES: { id: Scope; note: string }[] = [
  { id: "design", note: "Drawings, materials, a clear direction" },
  { id: "interior", note: "Design, specification, and styling" },
  { id: "turnkey", note: "Design and the build, through handover" },
];

const TURNKEY_PACKAGES: {
  id: Finish;
  image: string;
  tagline: string;
  note: string;
}[] = [
  {
    id: "luxe",
    image: "/media/evening-room.jpg",
    tagline: "Bespoke Without Compromise",
    note: "Exclusive materials + Sophisticated craftsmanship",
  },
  {
    id: "premium",
    image: "/media/walnut-stone.jpg",
    tagline: "Elevated Everyday Living",
    note: "Premium materials + Thoughtful craftsmanship",
  },
  {
    id: "standard",
    image: "/media/kitchen.jpg",
    tagline: "Style Meets Functionality",
    note: "Durable materials + Standard craftsmanship",
  },
  {
    id: "basic",
    image: "/media/window-seat.jpg",
    tagline: "Beautiful Living, Simplified",
    note: "Essential materials + Standard craftsmanship",
  },
];

const DESIGN_DELIVERABLES = [
  "3D Design Views",
  "2D Layout Drawings",
  "Design Revision - 3",
  "Design Drafts - 1",
  "Mood Board",
  "Color & Material Selection - Basic",
  "Post-Design Support - 10 Days",
  "Design Discussion Virtual Meet - 6 days for 1 hour",
];

const CONSULTING_PACKAGES: {
  id: "premium" | "standard";
  title: string;
  rate: string;
  items: string[];
}[] = [
  {
    id: "premium",
    title: "PREMIUM",
    rate: CONSULTING_RATE.premium.label,
    items: [
      "3D Design Views - 4views/Room",
      "2D Layout Drawings",
      "Site Visits - 5",
      "Design Revision - 5",
      "Design Drafts - 2",
      "Mood Board",
      "Color & Material Selection - Detailed",
      "Post-Design Support - 15 Days",
      "Vendor Recommendations - Premium Skilled vendors",
      "Electrical Layout",
      "Plumbing Layout",
      "Furniture Recommendations",
    ],
  },
  {
    id: "standard",
    title: "STANDARD",
    rate: CONSULTING_RATE.standard.label,
    items: [
      "Space Planning",
      "3D Design Views",
      "2D Layout Drawings",
      "Site Visits - 2",
      "Design Revision - 3",
      "Design Drafts - 1",
      "Mood Board",
      "Color & Material Selection - Basic",
      "Post-Design Support - 10 Days",
      "Design Discussion Virtual Meet - 6 days for 1 hour",
    ],
  },
];

export function EstimateDialog({ open, onOpenChange }: Props) {
  const [step, setStep] = useState(0);
  const [room, setRoom] = useState<RoomKind | null>(null);
  const [scope, setScope] = useState<Scope | null>(null);
  const [area, setArea] = useState(1800);
  const [finish, setFinish] = useState<Finish | null>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function reset() {
    setStep(0);
    setRoom(null);
    setScope(null);
    setArea(1800);
    setFinish(null);
    setName("");
    setContact("");
    setLocation("");
    setSent(false);
    setSubmitting(false);
  }

  function close(next: boolean) {
    onOpenChange(next);
    if (!next) reset();
  }

  function handleBack() {
    if (step === 3 && finish) {
      setFinish(null);
      return;
    }
    setStep((value) => Math.max(0, value - 1));
  }

  const ready = room && scope && finish;
  const result = ready ? composeEstimate({ room, scope, finish, area } satisfies EstimateInput) : null;

  const packageSummaryLabel =
    scope === "design" ? null : finish ? FINISH_LABEL[finish] : null;

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (!ready || !result) return;
    const entry = {
      name,
      contact,
      location,
      room,
      scope,
      finish: packageSummaryLabel ?? SCOPE_LABEL[scope],
      area,
      low: result.low,
      high: result.high,
      at: new Date().toISOString(),
    };
    const key = "mishaye-enquiries";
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
          name,
          contact,
          location,
          room_type: ROOM_LABEL[room],
          project_scope: SCOPE_LABEL[scope],
          selected_package: packageSummaryLabel ?? SCOPE_LABEL[scope],
          area_sq_ft: `${area.toLocaleString()} sq ft`,
          estimated_cost: `${money(result.low)} – ${money(result.high)}`,
          from_name: "Mishaye Studio Cost Estimator",
          subject: `New Project Estimate Inquiry from ${name} - MISHAYE STUDIO`,
        }),
      });
    } catch (err) {
      console.error("Web3Forms estimate submission error:", err);
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto bg-paper text-ink outline-none">
          <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-6 py-6 md:px-10">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-muted">Estimate</p>
                {step > 0 && !sent && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="mt-3 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    Back
                  </button>
                )}
              </div>
              <Dialog.Close className="grid size-11 place-items-center rounded-full border border-line">
                <X className="size-4" aria-hidden />
                <span className="sr-only">Close</span>
              </Dialog.Close>
            </div>

            {sent && result && room && scope && finish ? (
              <div className="flex flex-1 flex-col justify-center py-16">
                <p className="eyebrow text-muted">Received</p>
                <Dialog.Title className="chapter mt-4 max-w-xl">
                  We’ll write within two working days.
                </Dialog.Title>
                <Dialog.Description className="mt-6 max-w-md text-ink-soft">
                  {SCOPE_LABEL[scope]} for {ROOM_LABEL[room].toLowerCase()}, {area.toLocaleString()}{" "}
                  sq ft{packageSummaryLabel ? `, ${packageSummaryLabel}` : ""}. A composed range of{" "}
                  {money(result.low)} – {money(result.high)}.
                </Dialog.Description>
                <button
                  type="button"
                  onClick={() => close(false)}
                  className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-cream"
                >
                  <span className="eyebrow">Back to the studio</span>
                  <span className="grid size-11 place-items-center rounded-full bg-cream text-ink">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex flex-1 flex-col py-10 md:py-14">
                <p className="eyebrow text-muted tabular-nums">0{step + 1} — 04</p>

                {step === 0 && (
                  <Step
                    title="What are we composing?"
                    description="Choose the scale. The range adjusts with it."
                  >
                    {ROOMS.map((item) => (
                      <Choice
                        key={item.id}
                        label={ROOM_LABEL[item.id]}
                        note={item.note}
                        onClick={() => {
                          setRoom(item.id);
                          setStep(1);
                        }}
                      />
                    ))}
                  </Step>
                )}

                {step === 1 && (
                  <Step
                    title="How far should we take it?"
                    description="Design only, the full interior, or the build as well."
                  >
                    {SCOPES.map((item) => (
                      <Choice
                        key={item.id}
                        label={SCOPE_LABEL[item.id]}
                        note={item.note}
                        onClick={() => {
                          setScope(item.id);
                          setStep(2);
                        }}
                      />
                    ))}
                  </Step>
                )}

                {step === 2 && (
                  <Step
                    title="How large is it?"
                    description="A starting measure. We confirm it on site."
                  >
                    <p className="display mt-10 tabular-nums">{area.toLocaleString()}</p>
                    <p className="eyebrow mt-2 text-muted">Square feet</p>
                    <label className="mt-8 block">
                      <span className="sr-only">Area in square feet</span>
                      <input
                        type="range"
                        min={400}
                        max={4800}
                        step={50}
                        value={area}
                        onChange={(event) => setArea(Number(event.target.value))}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-cream"
                    >
                      <span className="eyebrow">Continue</span>
                      <span className="grid size-11 place-items-center rounded-full bg-cream text-ink">
                        <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </button>
                  </Step>
                )}

                {step === 3 && !ready && scope === "design" && (
                  <div>
                    <Dialog.Title className="chapter mt-6 max-w-2xl">
                      Bridging creative vision with technical precision
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      Design direction deliverables and pricing rate
                    </Dialog.Description>
                    <button
                      type="button"
                      onClick={() => setFinish("standard")}
                      className="mt-8 flex w-full flex-col gap-6 rounded-2xl border border-line bg-cream/65 p-6 text-left transition-colors hover:border-walnut sm:flex-row sm:items-start sm:justify-between sm:p-8"
                    >
                      <ul className="space-y-1.5 text-sm text-ink-soft">
                        {DESIGN_DELIVERABLES.map((item) => (
                          <li key={item}>- {item}</li>
                        ))}
                      </ul>
                      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <span className="text-base tabular-nums text-ink">{DESIGN_RATE.label}</span>
                        <span className="grid size-11 place-items-center rounded-full border border-line">
                          <ArrowRight className="size-4" aria-hidden />
                        </span>
                      </div>
                    </button>
                  </div>
                )}

                {step === 3 && !ready && scope === "interior" && (
                  <div>
                    <Dialog.Title className="chapter mt-6 max-w-2xl">
                      Bridging creative vision with technical precision
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      Full interior consulting packages and pricing rates
                    </Dialog.Description>
                    <div className="mt-8 grid gap-6">
                      {CONSULTING_PACKAGES.map((pkg) => (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setFinish(pkg.id)}
                          className="flex w-full flex-col gap-5 rounded-2xl border border-line bg-cream/65 p-6 text-left transition-colors hover:border-walnut sm:p-8"
                        >
                          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                            <span className="text-xl uppercase tracking-wide text-ink">
                              {pkg.title}
                            </span>
                            <span className="text-base tabular-nums text-ink">{pkg.rate}</span>
                          </div>
                          <div className="flex items-end justify-between gap-4">
                            <ul className="space-y-1.5 text-sm text-ink-soft">
                              {pkg.items.map((item) => (
                                <li key={item}>
                                  {pkg.id === "premium" ? `* ${item}` : `- ${item}`}
                                </li>
                              ))}
                            </ul>
                            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
                              <ArrowRight className="size-4" aria-hidden />
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && !ready && scope === "turnkey" && (
                  <Step
                    title="Which package to register?"
                    description="Four distinctive experiences. One commitment to exceptional design."
                  >
                    <div className="mt-8 grid gap-2">
                      {TURNKEY_PACKAGES.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFinish(item.id)}
                          className="flex items-center justify-between gap-4 border-b border-line py-4 text-left"
                        >
                          <div className="flex items-center gap-4">
                            <img
                              src={item.image}
                              alt=""
                              className="size-16 shrink-0 object-cover md:size-20"
                            />
                            <span>
                              <span className="block text-xl uppercase tracking-wide">
                                {FINISH_LABEL[item.id]}
                              </span>
                              <span className="mt-0.5 block text-sm text-ink-soft">
                                {item.tagline}
                              </span>
                              <span className="mt-0.5 block text-xs text-muted">{item.note}</span>
                            </span>
                          </div>
                          <span className="hidden shrink-0 text-right text-xs tabular-nums text-muted sm:block">
                            {PACKAGE_RATE[item.id].label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </Step>
                )}

                {step === 3 && ready && result && (
                  <div>
                    <Dialog.Title className="chapter mt-6">A composed range</Dialog.Title>
                    <Dialog.Description className="mt-4 max-w-md text-ink-soft">
                      {[SCOPE_LABEL[scope], ROOM_LABEL[room], packageSummaryLabel, `${area.toLocaleString()} sq ft`]
                        .filter(Boolean)
                        .join(" · ")}
                    </Dialog.Description>
                    <p className="price-range mt-8 tabular-nums">
                      <span className="whitespace-nowrap">{money(result.low)}</span>
                      <span className="text-muted"> – </span>
                      <span className="whitespace-nowrap">{money(result.high)}</span>
                    </p>
                    <form onSubmit={send} className="mt-10 grid max-w-md gap-2">
                      <label>
                        <span className="sr-only">Your name</span>
                        <input
                          required
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Your name"
                          className="field-ink"
                          autoComplete="name"
                        />
                      </label>
                      <label>
                        <span className="sr-only">Email/Phone number</span>
                        <input
                          required
                          type="text"
                          value={contact}
                          onChange={(event) => setContact(event.target.value)}
                          placeholder="Email/Phone number"
                          className="field-ink"
                        />
                      </label>
                      <label>
                        <span className="sr-only">Location</span>
                        <input
                          required
                          type="text"
                          value={location}
                          onChange={(event) => setLocation(event.target.value)}
                          placeholder="Location"
                          className="field-ink"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-cream disabled:opacity-70"
                      >
                        <span className="eyebrow">
                          {submitting ? "Sending..." : "Send to the studio"}
                        </span>
                        <span className="grid size-11 place-items-center rounded-full bg-cream text-ink">
                          <ArrowRight className="size-4" aria-hidden />
                        </span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Step({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Dialog.Title className="chapter mt-6 max-w-xl">{title}</Dialog.Title>
      <Dialog.Description className="mt-4 text-ink-soft">{description}</Dialog.Description>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Choice({ label, note, onClick }: { label: string; note: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 border-b border-line py-5 text-left"
    >
      <span>
        <span className="block text-2xl tracking-tight">{label}</span>
        <span className="mt-1 block text-sm text-muted">{note}</span>
      </span>
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </button>
  );
}
