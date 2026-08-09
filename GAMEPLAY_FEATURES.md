# 🎨 Bidiots Party Auction Game – Features & Gameplay Guide

Inspired by **Jackbox Party Pack 2: Bidiots**, this document outlines the complete feature set, game theory mechanics, asymmetric intel systems, and UI/UX design specifications required to make **Nash Auction** an insanely addictive, chaotic, and strategic multiplayer party game.

---

## 🎮 1. Executive Summary & Core Game Loop

Nash Auction is a real-time, multi-device party game where players sketch custom drawings on their phones/controllers, receive private secret market intel, and compete in high-stakes art auctions to maximize their final net worth.

```
┌──────────┐     ┌──────────┐     ┌────────────────┐     ┌──────────┐     ┌──────────────┐
│  LOBBY   │ ──> │ DRAWING  │ ──> │ SECRET INTEL   │ ──> │ BIDDING  │ ──> │ FINAL REVEAL │
│ (Join)   │     │ (2 Prompts)    │ (Private Tips) │     │ (Auctions│     │ & DEBT REPAY │
└──────────┘     └──────────┘     └────────────────┘     └──────────┘     └──────────────┘
```

---

## 💡 2. Asymmetric Information & Secret Intel Engine

In classic auctions, all players see the same artwork. What makes **Bidiots** addictive is **Asymmetric Information**—every player receives **different, secret tips** on their mobile controllers before bidding starts.

### Intel Types
1. **📊 Appraisal Range**: *"Secret Intel: Appraised Market Value is $4,200 – $5,000"* (Accurate estimate).
2. **⚠️ Counterfeit Warning**: *"Secret Intel: COUNTERFEIT! Value is under $300!"* (Warns you to stay away or trick friends).
3. **🌟 Masterpiece Alert**: *"Secret Intel: RARE MASTERPIECE! True value is over $8,500!"*
4. **🎨 Artist Identity**: *"Secret Intel: Drawn by [Player Name]. If it sells high, they earn a 20% Royalty Commission!"*

### Strategic Gameplay Impact
- **Bluffing**: Players with trash intel can start bidding wars to force opponents into overpaying for worthless art.
- **Stealth Buying**: Players who know a piece is a masterpiece try to bid late and cheap to steal high-value assets.

---

## ⚡ 3. Screw Attacks & Emergency Bank Loans

To keep auctions tense and give losing players a comeback mechanism, two dynamic tactical tools are available:

### ⚡ Screw Attack ("SCREW YOUR RIVAL")
- **Quantity**: Each player receives **1 Screw Token per auction round**.
- **Mechanic**: Tap `⚡ SCREW [PLAYER NAME]` on your mobile screen during an active auction.
- **Effect**:
  - Automatically forces the targeted opponent to place an immediate forced bid (+$200 over current price).
  - **Low Balance Rule**: If the target player's cash balance is lower than `Current Bid + $200`, the forced bid is capped at their remaining cash balance without forcing an automatic loan.
  - Displays Host screen attack notification: **"⚡ PLAYER A SCREWED PLAYER B! FORCED BID $1,800!"**

### 🏦 Emergency Bank Loans ($2,500 Cash / $3,500 Debt)
- **Mechanic**: Tap `🏦 TAKE $2,500 BANK LOAN` on your phone controller when cash is low.
- **Effect**:
  - Gives **+$2,500 instant liquidity** to keep bidding.
  - Incurs a **-$3,500 Debt Repayment Penalty** assessed at final standings.
  - Limit: Maximum 2 loans per player per game.

---

## 💰 4. Artist Royalty Commissions

- **20% Artist Cut**: When an artwork sells at auction, the player who originally drew it receives a **20% Cash Commission** added directly to their wallet.
- **Incentive**: Encourages artists to hype up their own artwork or manipulate bidding wars on their creations.

---

## 🔊 5. Web Audio SFX & Live Audience Reaction Emoji Cannon

### Synthesized Web Audio Sound Engine (`soundEngine.js`)
Zero external assets required. Pure synthesized Web Audio API for zero latency running on **both Host display and Mobile Controllers**:
- **🔨 Wooden Gavel Bang**: Triggers on bids and lot sales (`playGavel()`).
- **⏱️ Urgent Countdown Tick**: Ticks every second when timer $\le 5\text{s}$ (`playTick()`).
- **🪙 Cash Cha-Ching**: Multi-tone chime on winning auctions and receiving loans (`playCash()`).
- **🚨 Screw Siren**: High-pitched laser whistle on Screw attacks (`playScrew()`).
- **🎺 Victory Fanfare**: Celebratory chord progression on final leaderboard (`playFanfare()`).

### Live Audience Emoji Cannon
- **Controller Reaction Bar**: Live buttons for 😂, 💸, 💩, 😱, 🔥, 🤡.
- **Host Display**: Tapping an emoji fires animated, floating emoji particles across the main Host screen in real-time.

---

## 🎨 6. Design System & High-Contrast Fine Art Palette

Following high-contrast, high-readability design guidelines:
- **Color Palette**: Classic Auction Ivory (`#FDFBF7`), Charcoal Slate (`#1E293B` / `#0F172A`), Fine Art Gold (`#D4AF37`).
- **Typography**: Heavy `font-black` headings and numbers for maximum long-distance visibility on Host screens.
- **Containers**: Solid white card containers (`#FFFFFF`) with gold accent borders (`border-2 border-amber-600`) and subtle shadows.
- **Animations**: Framer Motion micro-animations for price jumps, countdown urgency, and card entries.

---

## 📊 7. Final Scoring & Leaderboard Calculation

Final net worth is calculated at the conclusion of all auction rounds:

$$\text{Final Net Worth} = \text{Remaining Cash} + \text{Total Portfolio Value} + \text{Commissions} - (3,500 \times \text{Loans Taken})$$

| Rank | Player | Gross Cash | Portfolio Value | Debt Penalty | Final Net Worth |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 🥇 1st | **Alex** | $8,200 | $12,500 | -$3,500 (1 Loan) | **$17,200** |
| 🥈 2nd | **Jordan** | $4,500 | $9,000 | $0 | **$13,500** |
| 🥉 3rd | **Sam** | $1,200 | $2,100 | -$7,000 (2 Loans) | **-$3,700** |

---

## 🛠️ 8. Server & Socket Event Architecture

### New Socket Events

| Event Name | Direction | Payload | Description |
| :--- | :--- | :--- | :--- |
| `screw_player` | Client -> Server | `{ targetPlayerId }` | Triggers a forced bid attack on target player. |
| `screw_activated` | Server -> Room | `{ attackerName, targetName, newBid }` | Broadcasts attack notification to host and players. |
| `take_bank_loan` | Client -> Server | `null` | Grants $2,500 cash with $3,500 end-game debt. |
| `loan_taken_success` | Server -> Client | `{ cash, loansTaken }` | Confirms loan to controller. |
| `send_reaction` | Client -> Server | `{ emoji }` | Sends live reaction emoji. |
| `audience_reaction` | Server -> Host | `{ emoji, playerName }` | Displays floating reaction on Host screen. |

---

*This guide serves as the official feature roadmap for Nash Auction (Bidiots Edition).*
