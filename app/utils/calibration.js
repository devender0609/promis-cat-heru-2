// Tactical calibration utilities.
import mapping from "../mapping_shrink085.json";
import subgroupTable from "../subgroup-deltas.json";

const SAFE_ALPHA = 0.90;
const BASE_OFFSETS = {
  "Physical Function": -20,
  "Pain Interference": -10,
  "Ability to Participate in Social Roles": 0,
  "Anxiety": 0,
  "Depression": 0,
};

function alphaBySE(se) {
  if (se == null || !isFinite(se)) return SAFE_ALPHA;
  if (se <= 2.0) return 0.93;
  if (se <= 3.0) return 0.90;
  return 0.85;
}

function weightBySeverity(t) {
  const d = Math.abs((t ?? 50) - 50);
  return Math.max(0, Math.min(1, (d - 2) / 8)); // 0→1 as |t-50| goes 2→10
}

function domainBaseOffset(domain) {
  const dom = mapping?.domains?.[domain];
  if (dom && typeof dom.offset === "number") return dom.offset;
  return BASE_OFFSETS[domain] ?? 0;
}

function subgroupDelta(domain, site) {
  try {
    const d = subgroupTable?.domains?.[domain] ?? {};
    const v = d?.[site];
    return Number.isFinite(v) ? v : 0;
  } catch (e) {
    return 0;
  }
}

export function linkedTFinal({ domain, ourT, seT, site }) {
  const alpha = alphaBySE(seT);
  const w = weightBySeverity(ourT);
  const baseOffset = domainBaseOffset(domain) * w;
  const core = baseOffset + 50 + alpha * ((ourT ?? 50) - 50);
  const micro = subgroupDelta(domain, site);
  const y = core + micro;
  return Math.max(20, Math.min(80, y));
}
