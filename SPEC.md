# 📄 Feature Spec: Nash Auction V2 (Bidiots Party Edition)

## Problem Statement

Players of Nash Auction currently experience a basic auction loop with symmetric information and limited tactical interactions. Without asymmetric secret market intel, tactical attack items, debt leverage mechanisms, or prompt variation, game sessions lack high-stakes strategic depth, dynamic comeback mechanics, and the hilarious chaos typical of Jackbox-style party games like *Bidiots*.

---

## Solution

Upgrade Nash Auction to **Version 2 (Bidiots Party Edition)**:
1. **Dual Prompt Drawing Phase**: Each player draws **2 random prompts**, creating up to 8 total auction lots per game.
2. **Asymmetric Secret Intel Phase**: Each player receives **1 private secret tip** on their phone controller before auctions begin (market range appraisal, counterfeit warning, masterpiece alert, or artist identity tip).
3. **Screw Attack Engine**: Each player receives **1 Screw Token per auction round** to force a targeted opponent into an immediate +$200 forced bid.
4. **Emergency Bank Loans**: Players can take up to 2 loans ($2,500 cash / -$3,500 end-game debt penalty) when liquidity is needed.
5. **Artist Royalty Cut**: 20% instant cash commission paid to the original artist whenever their artwork sells.
6. **Live Audience Emoji Cannon & Dual Synthesized Web Audio SFX**: Floating emoji reactions on the Host screen and synthesized Web Audio sound effects played on both Host and Phone controllers.
7. **Perplexity Aesthetic & Dynamic Host QR Code**: Dark Obsidian theme, `rounded-[32px]` containers, `font-black` typography, and automatic host QR code rendering pointing to active host URL (ngrok compatible).

---

## User Stories

1. As a host, I want the lobby to generate a QR code pointing to the active host URL (including ngrok links), so that players can quickly join on mobile devices.
2. As a player, I want to receive 2 distinct drawing prompts during the drawing phase, so that there is a larger and more varied art catalog to bid on.
3. As a player, I want to view my secret intel tip on my phone controller before bidding starts, so that I have private market information about an artwork.
4. As a player, I want to see accurate valuation ranges in my secret intel, so that I can estimate the profit margin of specific paintings.
5. As a player, I want to receive counterfeit warnings in my secret intel, so that I can avoid overpaying or trick opponents into bidding on trash art.
6. As a player, I want to receive masterpiece alerts in my secret intel, so that I can stealthily acquire high-value art below market price.
7. As a player, I want to receive artist identity intel, so that I can target artwork drawn by myself or rivals to earn/deny commissions.
8. As a player, I want to use my Screw Attack token during an auction round, so that I can force my targeted rival to place an immediate +$200 bid.
9. As a target player who gets screwed, I want the system to force my bid up to my available cash balance if I have less than the full +$200 increment, so that I am not automatically forced into debt against my will.
10. As a player with low cash, I want to take an Emergency Bank Loan ($2,500 cash for $3,500 debt), so that I can stay competitive in high-value auctions.
11. As an artist, I want to automatically receive a 20% cash commission whenever an artwork I drew is purchased at auction, so that I am rewarded for creating desirable art.
12. As a player, I want to tap reaction emojis (😂, 💸, 💩, 😱, 🔥, 🤡) on my phone controller during auctions, so that floating animated emojis explode across the main Host display in real time.
13. As a player and host, I want synthesized Web Audio SFX (gavel, countdown tick, cash chime, screw siren, victory fanfare) to play on both Host and mobile devices, so that the game feels vibrant without loading heavy audio files.
14. As a player, I want the end-game leaderboard to calculate net worth as `Cash + Portfolio Value + Artist Commissions - Loan Repayments`, so that the true winner is determined fairly.

---

## Implementation Decisions

### Modules & Socket API Contracts

1. **Room State & Socket Protocol (`server.js`)**:
   - Extend room state model to handle `drawings` array (2 per player), `secretIntel` map (1 per player), `screwTokens` map (1 per round per player), and `loansTaken` map (max 2 per game).
   - New socket events:
     - `submit_drawings`: Client $\rightarrow$ Server (`{ drawings: [{ prompt, imageData }] }`).
     - `screw_player`: Client $\rightarrow$ Server (`{ targetPlayerId }`).
     - `screw_activated`: Server $\rightarrow$ Room (`{ attackerId, targetId, forcedBid }`).
     - `take_bank_loan`: Client $\rightarrow$ Server (`{}` $\rightarrow$ returns `{ cash, loansTaken }`).
     - `send_reaction`: Client $\rightarrow$ Server (`{ emoji }`).
     - `audience_reaction`: Server $\rightarrow$ Host (`{ emoji, playerName }`).

2. **Intel Engine Logic (`server.js`)**:
   - Art true values generated between $100 and $10,000.
   - Counterfeit threshold: $< \$300$. Masterpiece threshold: $> \$8,500$.
   - Appraised range: $[\text{True Value} \times 0.85, \text{True Value} \times 1.15]$.

3. **Client Screens (`client/src/screens/`)**:
   - `LobbyScreen.jsx` & `HostScreen.jsx`: Dynamic QRCode generation (`qrcode.react`) based on `window.location.origin` (supports ngrok).
   - `DrawingScreen.jsx`: Dual-step drawing flow for 2 prompts per player.
   - `SecretIntelScreen.jsx`: Controller-only private intel display screen before bidding starts.
   - `AuctionScreen.jsx` & `HostScreen.jsx`: Real-time Screw Attack button, Emergency Loan button, Emoji Cannon bar, and timer (2 mins per lot max).
   - `FinalResultsScreen.jsx`: Itemized net worth table breakdown.

4. **Web Audio Sound Engine (`client/src/utils/soundEngine.js`)**:
   - Zero-dependency Web Audio API synthesizer for `playGavel()`, `playTick()`, `playCash()`, `playScrew()`, and `playFanfare()`.

5. **Design System**:
   - Preserve existing project design system, CSS styling, and screen layouts; extend seamlessly without rewriting UI components.

---

## Testing Decisions

- **What Makes a Good Test**: Tests focus exclusively on observable socket payloads, mathematical settlement algorithms, and state transitions, without asserting on private internal variables.
- **Modules Tested**: `server.js` socket event handlers (Drawing submission, Intel distribution, Screw Attack calculations, Bank Loans, Artist Commissions, and Final Net Worth calculations).
- **Prior Art**: Socket integration tests using `socket.io-client` against in-memory game room states (`test_game.cjs`).

---

## Out of Scope

- Third-party social login integration (players join via nickname + room code).
- External mp3 audio asset loading (all sound effects generated via Web Audio API).
- Custom vector canvas drawing tools beyond base brush color and thickness.

---

## Further Notes

- Network configuration: `server.js` CORS settings set to `*` to ensure seamless tunneling via ngrok.
- Maximum artworks auctioned per game session capped at 8 (or total drawings submitted if fewer than 4 players).
