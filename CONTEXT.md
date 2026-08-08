# 📜 Nash Auction (v2 - Bidiots Party Edition) - CONTEXT.md

## 🎯 1. Project Overview & Objective
**Nash Auction** is a multi-device, real-time party auction game inspired by Jackbox Party Pack 2: *Bidiots*.
Players draw custom artwork on their mobile phone controllers, receive asymmetric secret market intel, and participate in fast-paced real-time auctions on the main Host screen. The goal is to maximize final net worth through strategic bidding, bluffing, screw attacks, and artist royalty harvesting.

---

## 📖 2. Key Domain Terminology & Glossary
- **Host Screen**: The main shared display (e.g. TV / Projector / Desktop stream) running the auction room, live timer, leaderboard, sound effects, and emoji cannon visuals.
- **Controller Screen**: The responsive mobile interface where players join, draw prompt artworks, inspect private secret tips, tap bids, trigger screw attacks, take bank loans, and send live reaction emojis.
- **Asymmetric Secret Intel**: Private appraisal reports sent exclusively to individual phone screens (e.g. market valuation ranges, counterfeit warnings, artist identity, masterpiece alerts).
- **Screw Attack (`⚡ SCREW`)**: Tactical attack token (1 per auction round per player). Forcing a target opponent to place an immediate forced bid (+ $200 over current lot price).
- **Emergency Bank Loan (`🏦 BANK LOAN`)**: Cash liquidity mechanism giving +$2,500 instant wallet cash with a -$3,500 debt penalty assessed at final net worth scoring. Maximum 2 loans per player.
- **Artist Royalty Commission**: A 20% instant cash payout credited directly to the drawing's creator whenever their artwork is successfully sold at auction.
- **Counterfeit Artwork**: A low-value piece whose secret underlying value is < $300, designed for bluffing bidding wars.
- **Masterpiece Artwork**: A high-value piece whose secret underlying value exceeds $8,500.

---

## 🎮 3. Game Loop & Phase Architecture

```
┌──────────┐     ┌─────────────┐     ┌────────────────┐     ┌──────────────┐     ┌──────────────┐
│  LOBBY   │ ──> │   DRAWING   │ ──> │  SECRET INTEL  │ ──> │   BIDDING    │ ──> │ FINAL REVEAL │
│(Join/QR) │     │ (2 Prompts) │     │ (1 Tip / Player│     │ (Max 8 Lots) │     │ & DEBT REPAY │
└──────────┘     └─────────────┘     └────────────────┘     └──────────────┘     └──────────────┘
```

1. **Lobby Phase**:
   - Host displays 4-letter Room Code + dynamic QR Code targeting the active domain / ngrok public URL.
   - 2 to 8 players join via mobile web controllers.
2. **Drawing Phase**:
   - Each player is assigned **2 random drawing prompts**.
   - Each prompt generates a secret underlying artwork value ($100 – $10,000 range).
3. **Secret Intel Phase**:
   - Each player receives **1 secret intel tip** on their controller screen regarding an upcoming artwork.
4. **Bidding / Auction Phase**:
   - Max 8 total artworks selected at random per game session.
   - 2-minute max timer per auction lot (resets to 5s if bid placed in final seconds).
   - Real-time bidding, Screw Attacks, Emergency Loans, and Live Emoji Reactions.
5. **Final Reveal & Settlement Phase**:
   - Portfolio valuation reveal for each player.
   - Repayment of Emergency Loans (-$3,500 per loan taken).
   - Calculation of final net worth and victory leaderboard.

---

## 🧮 4. Core Mathematical Specifications

### Bidding & Screw Mechanics
- **Base Bid Increment**: Minimum +$100 over current bid.
- **Screw Attack Forced Bid**: Current Bid + $200.
- **Low Balance Screw Limit**: If target player's cash is less than `Current Bid + $200`, the forced bid takes all remaining cash (`Target Balance`), without triggering automatic loan execution.

### Financial Calculations
- **Artist Cut**: $\text{Artist Commission} = 0.20 \times \text{Winning Bid}$ (Paid immediately to creator).
- **Loan Liquidity**: $+\$2,500$ Cash upfront.
- **Loan Penalty**: $-\$3,500$ Debt per loan (Max 2 loans per game).
- **Final Net Worth**:
  $$\text{Final Net Worth} = \text{Remaining Cash} + \text{Total Underlying Portfolio Value} + \text{Total Commissions Earned} - (3,500 \times \text{Loans Taken})$$

---

## 🎨 5. Design & Technical Constraints

- **Aesthetic**: Minimalist high-end Perplexity design system (`font-black` bold headings, sleek dark Obsidian `#090D16` palette, `rounded-[32px]` containers, glassmorphism UI).
- **Audio System**: Dual Web Audio API sound engine (`soundEngine.js`) running synthesized audio (Gavel, Tick, Cash, Siren, Fanfare) on **both Host screen and Phone Controllers**.
- **Network Compatibility**: Server and client designed for local hosting + ngrok tunneling support (`CORS` friendly socket handling, dynamic origin QR code generation).
- **Architecture**:
  - Express.js + Socket.io backend (`server.js`).
  - React + Vite + Vanilla CSS frontend (`client/src/`).
