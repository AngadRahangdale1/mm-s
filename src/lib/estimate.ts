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

export const DESIGN_RATE = { low: 40, high: 60, label: "₹40 - ₹60 / sq.ft" };

export const CONSULTING_RATE: Record<"premium" | "standard", { low: number; high: number; label: string }> = {
  premium: { low: 90, high: 120, label: "₹90 - ₹120 / sq.ft" },
  standard: { low: 70, high: 90, label: "₹70 - ₹90 / sq.ft" },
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
  const factor = ROOM_FACTOR[input.room];
  let rate: { low: number; high: number };

  if (input.scope === "design") {
    rate = DESIGN_RATE;
  } else if (input.scope === "interior") {
    const tier = input.finish === "premium" || input.finish === "luxe" ? "premium" : "standard";
    rate = CONSULTING_RATE[tier];
  } else {
    rate = PACKAGE_RATE[input.finish];
  }

  const rawLow = rate.low * input.area * factor;
  const rawHigh = rate.high * input.area * factor;
  const step = rawLow >= 100000 ? 10000 : 1000;

  const low = Math.round(rawLow / step) * step;
  const high = Math.round(rawHigh / step) * step;

  return {
    low,
    high,
  };
}

export function money(value: number) {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}\u00A0L`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
