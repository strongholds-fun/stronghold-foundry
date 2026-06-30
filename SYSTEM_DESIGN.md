# STRONGHOLD — System Design (C4 Container Level)

This document models STRONGHOLD at the **C4 container level**: the deployable units, their responsibilities, the technology in each, and the protocols between them. Components inside each container are documented in their own repos.

---

## Context Summary

A player discovers STRONGHOLD on X, opens the web game, and plays for free with no wallet. Progress saves locally. When a player opts in, the game submits scores and replays to a backend, applies an anti-farm daily cap, and bridges Gold to the on-chain **$HOLD** token on Solana.

---

## Containers

### 1. Game Client (Arena)
- **Name**: stronghold-arena
- **Description**: The playable 3D tower-defense client. Renders dungeons, towers, enemies; runs the wave loop; captures replays.
- **Type**: Web Application (SPA)
- **Technology**: Three.js + Vite, TypeScript, mobile-first
- **Deployment**: Static hosting / CDN at strongholds.fun

### 2. Relay API
- **Name**: stronghold-relay
- **Description**: Leaderboard ingestion, replay storage and verification, wallet↔profile linking, daily-cap accounting, Gold→$HOLD conversion authorization.
- **Type**: API service
- **Technology**: Node.js / TypeScript, Postgres-backed store
- **Deployment**: Containerized service behind HTTPS

### 3. Save Store (Local)
- **Name**: localStorage (`stronghold_save_v1`)
- **Description**: Off-chain, wallet-free progress for the play-first funnel.
- **Type**: Client-side key-value store
- **Technology**: Browser localStorage
- **Deployment**: In-browser

### 4. Tokenomics & Launch Scripts
- **Name**: stronghold-foundry/scripts
- **Description**: Off-chain modelling of EARN/SINK balance and PumpFun fair-launch orchestration.
- **Type**: CLI tooling
- **Technology**: TypeScript (ts-node)
- **Deployment**: Run locally / in CI

### 5. Solana Chain
- **Name**: Solana + $HOLD SPL token
- **Description**: Holds $HOLD balances, NFT mints (Commander heroes, tower skins, Warlord achievement), tournament prize pools.
- **Type**: Public ledger
- **Technology**: Solana, SPL token, PumpFun
- **Deployment**: Mainnet (Phase 2)

---

## Interfaces

### Relay API (REST/HTTPS)
- **Protocol**: REST over HTTPS, JSON envelope
- **Specification**: see `stronghold-relay/ENDPOINTS.md`
- **Endpoints**:
  - `POST /v1/scores` — submit a dungeon score + replay
  - `GET /v1/leaderboard/:season` — fetch the weekly seeded leaderboard
  - `POST /v1/convert` — authorize a Gold→$HOLD conversion (cap-checked)
  - `POST /v1/wallet/link` — bind a wallet to a profile

### Solana RPC (JSON-RPC)
- **Protocol**: Solana JSON-RPC
- **Description**: token transfers, NFT mints, prize-pool settlement

---

## Dependencies

### Containers Used
- **Arena → Relay**: HTTPS/JSON for scores, leaderboard, conversion requests.
- **Arena → Save Store**: synchronous local read/write of profile state.
- **Relay → Solana**: signed transactions for conversion settlement and NFT mints.
- **Foundry scripts → Solana**: PumpFun launch transactions, supply distribution.

### External Systems
- **PumpFun**: fair-launch venue for $HOLD.
- **Phantom / Solflare**: wallet signing for opt-in players.

---

## Infrastructure

- **Deployment Config**: static CDN for Arena; containerized Relay; CI in `.github/workflows/build.yml`.
- **Scaling**: Arena scales via CDN edge; Relay scales horizontally (stateless API, shared Postgres + object store for replays).
- **Resources**: Relay is I/O-bound on replay verification; size workers to weekly tournament peaks.

---

## Container Diagram

```mermaid
C4Container
    title Container Diagram for STRONGHOLD

    Person(player, "Player", "Plays free, opts into $HOLD")

    System_Boundary(stronghold, "STRONGHOLD") {
        Container(arena, "Game Client (Arena)", "Three.js + Vite", "Plays dungeons, captures replays")
        Container(relay, "Relay API", "Node.js / TypeScript", "Scores, replays, daily cap, conversion auth")
        ContainerDb(save, "Save Store", "Browser localStorage", "Wallet-free progress")
        Container(scripts, "Tokenomics & Launch Scripts", "TypeScript CLI", "EARN/SINK model, PumpFun launch")
    }

    System_Ext(solana, "Solana + $HOLD", "SPL token, NFTs, prize pools")
    System_Ext(pump, "PumpFun", "Fair-launch venue")
    System_Ext(wallet, "Phantom / Solflare", "Wallet signing")

    Rel(player, arena, "Plays", "HTTPS")
    Rel(arena, save, "Reads/writes", "localStorage API")
    Rel(arena, relay, "Submits scores, requests conversion", "JSON/HTTPS")
    Rel(arena, wallet, "Requests signature", "Wallet adapter")
    Rel(relay, solana, "Settles conversions, mints NFTs", "Solana RPC")
    Rel(scripts, pump, "Orchestrates fair launch", "API")
    Rel(scripts, solana, "Distributes supply", "Solana RPC")
```

---

## Trust Boundaries

The Arena is untrusted client code. The Relay never accepts a score as authoritative without replay verification, and every Gold→$HOLD conversion is gated server-side by the daily cap. The chain is the final settlement layer; the Relay relays, it does not mint without a verified, cap-checked request.
