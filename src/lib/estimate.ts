export type RoomKind = "apartment" | "duplex" | "villa" | "farmhouse";
export type Scope = "design" | "interior" | "turnkey";
export type Finish = "luxe" | "premium" | "standard" | "basic";

export type EstimateInput = {
  room: RoomKind;
  scope: Scope;
  area: number;
  finish: Finish;
};

export const PACKAGE_RATE: Record<Finish, { low: number; high: number; label: string }> = {
  luxe: { low: 3000, high: 5000, label: "₹3,000–5,000 / sq. ft." },
  premium: { low: 2000, high: 3000, label: "₹2,000–3,000 / sq. ft." },
  standard: { low: 1200, high: 2000, label: "₹1,200–2,000 / sq. ft." },
  basic: { low: 800, high: 1200, label: "₹800–1,200 / sq. ft." },
};

const SCOPE_FACTOR: Record<Scope, number> = {
  design: 0.16,
  interior: 0.55,
  turnkey: 1,
};

const ROOM_FACTOR: Record<RoomKind, number> = {
  apartment: 1,
  duplex: 1.05,
  villa: 1.1,
  farmhouse: 1.15,
};

export const ROOM_LABEL: Record<RoomKind, string> = {
  apartment: "An Apartment/Flat",
  duplex: "A Duplex",
  villa: "A Villa",
  farmhouse: "A Farmhouse",
};

export const SCOPE_LABEL: Record<Scope, string> = {
  design: "Design direction",
  interior: "Full interior consulting",
  turnkey: "Turnkey renovation",
};

export const FINISH_LABEL: Record<Finish, string> = {
  luxe: "Luxe",
  premium: "Premium",
  standard: "Standard",
  basic: "Basic",
};

export function composeEstimate(input: EstimateInput) {
  const pkg = PACKAGE_RATE[input.finish];
  const scale = input.area * ROOM_FACTOR[input.room] * SCOPE_FACTOR[input.scope];
  const low = Math.round((pkg.low * scale) / 10000) * 10000;
  const high = Math.round((pkg.high * scale) / 10000) * 10000;

  return {
    low,
    high,
    includes: INCLUDES[input.scope],
  };
}

const INCLUDES: Record<Scope, string[]> = {
  design: [
    "Measured plan and a room-by-room layout",
    "Material and finish schedule",
    "Lighting plan and a furniture direction",
  ],
  interior: [
    "Everything in design direction",
    "Specification, samples, and procurement guidance",
    "Styling and a punch list before you move in",
  ],
  turnkey: [
    "Design, specification, and the build",
    "Trades, timing, and a single budget",
    "Handover of a room that is ready to live in",
  ],
};

export function money(value: number) {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
