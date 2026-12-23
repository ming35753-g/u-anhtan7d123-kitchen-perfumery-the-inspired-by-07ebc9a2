import { mkdirSync, writeFileSync } from "node:fs";

// Inspired-by Santal 33 kitchen formula.
// Iteration 1: accord subtotals, pre-diluted traces, and a vetiver
// swap for costly papyrus oil make the bench work more realistic.
// Iteration 2: name the balance (sandalwood-led, leather/smoke as
// traces only), note Ambroxan dissolving, and add labelling.
// The concentrate totals exactly 10.00 g before dilution.
const entry = `Santal-33-inspired EDP (10.00 g concentrate)
Creamy sandalwood-led; dry cedar/iris, cardamom-violet lift, leather/smoke as traces.
TOP 0.85 g: bergamot FCF 0.45, cardamom oil 0.35, violet leaf absolute 10%* 0.05
HEART 2.45 g: Irisone Alpha 0.90, Virginia cedarwood 1.30, vetiver oil 0.25
BASE 6.70 g: Sandalore 2.80, Polysantol 0.60, Iso E Super 1.60, Ambroxan 0.50, Galaxolide 50%* 0.70, benzoin resinoid 50%* 0.20, isobutyl quinoline 10%* 0.20, birch tar 10%* 0.10
*pre-diluted in ethanol; all weights in grams.
Dilute 15%: 1.50 g concentrate + 8.50 g perfumer's ethanol (96%) = 10.00 g.
Weigh base, heart, top into amber glass (0.01 g scale); swirl, rest 48 h (Ambroxan dissolves slowly; warm-water bath, never flame). Add ethanol, macerate dark/cool 3-4 weeks, shake weekly; chill, filter if hazy, bottle, label date.
Safety: gloves/ventilation; check SDS/IFRA limits; patch-test inner forearm 24 h, stop if red/itchy; flammable—keep from flame, off broken skin/eyes.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length, "characters");
