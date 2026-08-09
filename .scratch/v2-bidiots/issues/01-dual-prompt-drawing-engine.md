# 01 — Dual-Prompt Drawing Engine

**What to build:**
Extend the existing drawing phase to assign 2 distinct prompts per player. The controller screen leads each player through completing 2 separate drawings sequentially. The server stores all submitted artwork (up to 8 total paintings per room) and assigns each piece an underlying market true value ($100–$10,000).

**Blocked by:** None — can start immediately.

**Status:** completed

- [x] Host and Controller handle 2 drawing prompts sequentially per player.
- [x] Server registers up to 8 total drawings per room with random true values ($100–$10,000).
- [x] Existing canvas drawing and image submission features remain fully compatible.
