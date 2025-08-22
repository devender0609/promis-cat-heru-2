# Bundle README

## Tactical Calibration Added
- SE‑adaptive α: 0.93 (SE≤2), 0.90 (2<SE≤3), 0.85 (SE>3).
- Severity‑weighted offsets (PF −20, PI −10, SR 0) that fade in outside ±2 from T=50 and reach full strength by ±10.
- Subgroup micro‑deltas from `app/subgroup-deltas.json` (update weekly via your job).

### Using in code
```
import { linkedTFinal } from "./utils/calibration";
const linked = linkedTFinal({ domain: domainName, ourT, seT, site: siteName });
```
