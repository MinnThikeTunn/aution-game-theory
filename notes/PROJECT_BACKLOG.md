# Master Project Backlog & Roadmap

**Maintained by:** `notetaker` & `pm_orchestrator`
**Project:** `bodbjanar` / `aution-game-theory`

---

## 🚀 Sprint 1: High-Priority Enhancements (Path to 100/100)

### 🎨 Design & UX (`ux_designer_specialist`)
- [ ] Upgrade UI components to `rounded-[32px]` cards with glassmorphism overlays.
- [ ] Add smooth CSS animations for real-time bid updates and leaderboards.
- [ ] Add dark-mode accent color system (emerald/violet neon accents on obsidian slate).

### 🔒 Security & Backend (`security_architect_specialist`)
- [ ] Add HTML/XSS sanitization helper for player nicknames and room names.
- [ ] Enforce server-side validation that bids originate from active room participants with sufficient balance.
- [ ] Implement socket event rate-limiting middleware.

### 💰 Financial & Monetization (`finance_specialist`)
- [ ] Implement bid validation rules to prevent negative bid amounts or integer overflow.
- [ ] Add room telemetry to monitor active player session duration and token expenditure.
- [ ] Design house commission fee logic (e.g., 5% transaction tax per completed auction).

### 🛠️ Technical & Architecture (`frontend_architect_specialist`)
- [ ] Implement socket event payload schema validation.
- [ ] Add explicit socket reconnection handler on the client side.
- [ ] Add unit tests for room management and auction bid validation functions.

### 🧪 QA & Edge Cases (`qa_edgecase_specialist`)
- [ ] Add anti-snipe timer extension logic in server auction loop.
- [ ] Add disconnect recovery fallback for room hosts.
- [ ] Test rapid multi-tab browser client stress scenario.

### ✍️ Copywriting & Messaging (`copywriter_specialist`)
- [ ] Update bidding button labels to reflect dynamic action state.
- [ ] Friendly toast notifications for bid success, outbid warnings, and winning announcements.
- [ ] Add welcoming onboarding micro-tips on room lobby cards.
