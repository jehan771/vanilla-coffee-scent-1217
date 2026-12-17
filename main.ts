import { mkdirSync, writeFileSync } from 'node:fs';

// Luxury vanilla-coffee room scent recipe (simmer pot, room only).
// Balance notes: whole beans cracked lightly release coffee slowly so it
// never turns bitter or dominant; a split vanilla pod (seeds and pod)
// carries the luxury note without alcohol-based extract; cocoa nibs,
// cardamom, orange peel, brown sugar and a gram of salt sit underneath
// the two leads as caramel, lift and depth.
const lines = [
  'Vanilla-Coffee Room Scent (simmer pot, room only)',
  'You need: 750ml water, 18g whole coffee beans, 1 vanilla pod (~3g), 10g dark brown sugar, 4g cocoa nibs, 2 green cardamom pods, one 5cm strip of orange peel (no white pith), 1g fine sea salt.',
  '1. Crack the beans lightly with a rolling pin. Split the vanilla pod lengthwise and scrape out the seeds.',
  '2. Put everything, pod included, in a small saucepan. Bring just to the boil, then turn to the lowest simmer, uncovered, for 45 minutes, topping up with hot water as needed.',
  'Scent: warm espresso crema folded into vanilla-bean custard, toasted caramel underneath, a faint bright lift of orange and cardamom; rich, never bitter or sugary.',
  'Room scent only: do not drink or apply to skin, never leave the pan unattended, and discard after use.',
];

const entry = lines.join('\n') + '\n';

// Gate: UTF-8 text of 1 to 800 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 800) {
  throw new Error('entry outside the 1-800 character gate');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
