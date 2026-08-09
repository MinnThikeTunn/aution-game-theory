# 03 — Screw Attack and Bank Loan Mechanics

**What to build:**
Extend active bidding rounds with real-time Screw Attacks (`⚡ SCREW`) and Emergency Bank Loans (`🏦 BANK LOAN`). Players get 1 Screw token per round to force an immediate +$200 bid on a rival (capped at target's available cash balance if lower). Players with low balance can take up to 2 bank loans ($2,500 cash / -$3,500 end-game debt).

**Blocked by:** 02-asymmetric-secret-intel-phase

**Status:** completed

- [x] Controller displays `⚡ SCREW [PLAYER]` button (1 token per round).
- [x] Screwed target places a forced bid (+$200 or remaining balance if balance < +$200).
- [x] Controller displays `🏦 TAKE $2,500 LOAN` button (max 2 per game).
- [x] Server updates wallet cash and tracks debt penalties.
