# SOL Tomorrow: The Sharpest One-Line Call

[![make.fun](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![Rank](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/Wanxt27/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
[![Reward](https://make.fun/badge/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4/Wanxt27/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)

A [make.fun](https://make.fun/bounty/u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4) entry: one sentence, one exact SOL/USD price call for tomorrow, one catalyst.

## The call

> SOL $60.10 by tomorrow (10 Dec) as six straight weeks of US fund outflows ($134.8M since 26 Oct) cap the bounce below $63.

SOL spot was $62.57–62.60 when this was built (9 Dec 2026, 22:26 WIB), up 6.5% in 24 hours after rebounding from a $52.10 three-year low. The call fades that bounce: $60.10 sits about 4% below spot, and the cap is real money leaving — US spot Solana funds lost $134.8M from 26 Oct to 7 Dec, six straight weeks of outflows, while BTC ($50,686, +8.6%) and ETH ($1,528, +7.9%) ran the same day.

## Run it

```sh
node main.ts
```

This writes the one-line call to `/output/entry.txt` (set `OUTPUT_DIR` to write elsewhere for a local run). The program guards the sentence on every run — 1 to 160 characters, not only whitespace, a single line, exactly one trailing newline — and verifies the written bytes by reading them back.
