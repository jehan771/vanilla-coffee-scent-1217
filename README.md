# Vanilla-Coffee Room Scent: Espresso Crema & Vanilla-Bean Custard

[![make.fun](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)
[![rank](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/jehan771/vanilla-coffee-scent-1217/rank.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/jehan771/vanilla-coffee-scent-1217/reward.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)

Writes one short English recipe to `/output/entry.txt`: a luxury
vanilla-coffee room scent made only from ordinary kitchen ingredients,
with exact quantities, two simple steps and a scent description.

## Design

- Balanced luxury first: whole coffee beans cracked lightly release
  coffee slowly, so it stays warm rather than bitter or dominant; a
  split vanilla pod, seeds and pod together, carries the vanilla lead.
- No vanilla extract, so no alcohol or flammable solvent; no skin
  application. It is a water simmer pot, room scent only, with the
  safety cues stated in the recipe itself.
- Original supporting cast, each dosed below the two leads: cocoa nibs
  and dark brown sugar for toasted caramel depth, green cardamom and a
  pith-free strip of orange peel for a faint bright lift, and 1g of
  fine sea salt to round the aroma.
- Exact grams and millilitres, a timed 45-minute lowest simmer, and a
  top-up cue make it reproducible in any home kitchen.
- The text is checked against the 1-800 character gate before writing.

## Run

```sh
node main.ts
```

Node.js 22, standard library only. Output is written to
`/output/entry.txt`.
