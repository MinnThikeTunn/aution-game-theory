# Frontend & Technical Architect Viewpoint (`frontend_architect_specialist`)

**Timestamp:** 2026-08-08
**Evaluator:** `frontend_architect_specialist` (Subagent Orchestration System)
**Stack:** Node.js, Express 5, Socket.IO 4, React, Vite

---

## 1. Code Architecture & Component Modularity
- **State Synchronization**: Enforce single source of truth on the server for auction timers and bid logs to eliminate client-side state drift.
- **Component Decomposition**: Decouple canvas rendering logic (`CanvasBoard.jsx`) from auction control controls (`AuctionBidding.jsx`) and lobby management (`RoomLobby.jsx`).
- **Error Boundaries**: Wrap real-time components in React Error Boundaries to prevent full app crashes if a socket packet is corrupted.

## 2. Real-Time Socket Performance
- **Throttling & Compression**: Throttle canvas drawing socket broadcasts (`canvas:draw`) to 30fps/60fps to prevent packet flooding on low-latency networks.
- **Auto-Reconnection Handling**: Implement socket exponential backoff reconnection with state recovery upon temporary disconnection.

## 3. Engineering Protocol & Quality
- **Refined Engineering Protocol**: Enforce surgical styling edits, strict DOM hierarchy investigation before mutation, and zero silent try/catch blocks.
- **TDD & Unit Testing**: Introduce Vitest / Jest test suites for game state transitions and socket message handlers.

---

## 4. Priority Action Items (Technical Angle)
- [ ] Implement socket event payload schema validation (e.g. using Zod or custom validators).
- [ ] Add explicit socket reconnection handler on the client side.
- [ ] Add unit tests for room management and auction bid validation functions.
