[![Bounty](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Indramunggahari10/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-ono10/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![Reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Indramunggahari10/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-ono10/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

# Sell Ice to a Penguin in One Line

A make.fun text-competition entry: one line that pitches a cube of ice to a
penguin, written to `entry.txt` by a deterministic Node program.

## The line

> One cube. It never melts, and if a leopard seal eats it you get a full refund. The seals have signed, and they are furious.

**123 characters** (ASCII only), no trailing newline.

The pitch is a warranty with a twist: the cube never melts, a leopard seal
eating it triggers a full refund, and the punch lands in the final clause —
the seals themselves have signed the contract, and they are furious about it.
A guarantee (a reason to buy) plus an absurd legal turn (the laugh), in an
angle no other entry took: a refund contract co-signed by the predator.

## Run

```sh
node main.ts
```

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set, otherwise to `/output/entry.txt`.

## Gate compliance

- `entry.txt` is UTF-8 text of 1–199 characters (123), not only whitespace.
- No trailing newline: the file is exactly the line, nothing else.
- Deterministic: the line is a string constant; same bytes every run.
- No network, no randomness, no reads outside the repo.
- `main.ts` self-checks the 1–199 character gate and the non-whitespace rule
  before writing, and logs the character count to stdout.
