# QA & Edge-Case Hunter Viewpoint (`qa_edgecase_specialist`)

**Timestamp:** 2026-08-08
**Evaluator:** `qa_edgecase_specialist` (Subagent Orchestration System)

---

## 1. Edge Case Matrix
1. **Host Disconnect during Active Auction**: If the host disconnects mid-auction, the room state should cleanly re-assign host permissions or pause the timer gracefully.
2. **0-Second Snipe Bidding**: Bids placed in the final 0.5 seconds must extend the timer by 5 seconds ("anti-snipe rule") to maintain fair bidding competition.
3. **Empty Canvas Submission**: If a player submits a completely blank drawing canvas, provide a default fallback prompt image or warning before auction phase.
4. **Single Player Room**: Prevent auction phase start if fewer than 2 active players remain in the room.

---

## 2. Priority Action Items (QA Angle)
- [ ] Add anti-snipe timer extension logic in server auction loop.
- [ ] Add disconnect recovery fallback for room hosts.
- [ ] Test rapid multi-tab browser client stress scenario.
