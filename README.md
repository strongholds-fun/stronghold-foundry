<div align="center">

# 🏰 stronghold-foundry

### Hold the line. Hold the bag.

The engine room of **STRONGHOLD** — the 3D tower-defense game where defending the Core and holding $HOLD are the same instinct. This repo holds the game build pipeline, the $HOLD tokenomics scripts, and the PumpFun fair-launch integrators.

![Chain](https://img.shields.io/badge/chain-Solana-14F195?style=flat-square&logo=solana)
![Engine](https://img.shields.io/badge/engine-Three.js%20%2B%20Vite-000000?style=flat-square&logo=three.js)
![Launch](https://img.shields.io/badge/launch-PumpFun%20fair-FFD24A?style=flat-square)
![Token](https://img.shields.io/badge/token-%24HOLD-57E0FF?style=flat-square)
![Status](https://img.shields.io/badge/status-pre--token-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

</div>

---

## What is STRONGHOLD

STRONGHOLD is a fun-first 3D tower-defense game with an optional Web3 layer. You defend a glowing **Core** on a floating island from waves of UFO saucers and ground monsters across 8 dungeons. The game is complete and free to play in the browser. **$HOLD** is the opt-in layer that adds permanent progression, cosmetics, and skill-based competition.

This is not a play-to-earn farm. The game leads, the token follows.

- **Play first, wallet later** — the entire game runs with no wallet (localStorage save).
- **Two currencies, strictly separate** — in-run Gold is pure gameplay; $HOLD is the on-chain meta token.
- **Skill-gated earning** — daily caps and weekly tournaments, not bot-farmable emissions.
- **SINK ≥ EARN** — deflationary lean by design.

---

## Core Mechanics

| Mechanic | Description |
|---|---|
| **The Core** | A glowing objective at the end of a winding path. Keep it alive through every wave. |
| **Towers** | 6 types — Turret, Cannon, Ballista, Catapult, Frost (slow), Tesla (chain lightning). |
| **Enemies** | 11 types — UFO flyers (scout → boss) and ground units (grunt → warlord). |
| **Dungeons** | 8 dungeons across 6 biomes: grass, snow, lava, desert, waste, crystal. |
| **Stars** | 1–3 per dungeon by lives remaining. Gates the next dungeon. |
| **Workshop** | 8 permanent skill upgrades; top tiers cost $HOLD. |

## $HOLD Holder Tiers

| Tier | Hold Requirement | Perk |
|---|---|---|
| **Recruit** | Any balance | Convert Gold → $HOLD, enter tournaments |
| **Defender** | Mid stake | Garrison staking yield + XP/gold boost |
| **Commander** | Hero NFT held | +10% tower damage / cheaper towers |
| **Warlord** | 3★ all dungeons | "Warlord" achievement NFT + status flair |

---

## How It Works

```
  PLAYER                GAME CLIENT (arena)         RELAY API            SOLANA
    │                         │                         │                  │
    │  open strongholds.fun   │                         │                  │
    ├────────────────────────►│                         │                  │
    │   play (no wallet)      │  save to localStorage   │                  │
    │◄────────────────────────┤                         │                  │
    │   clear dungeon         │  submit score + replay  │                  │
    │                         ├────────────────────────►│  verify replay   │
    │   connect wallet (opt)  │                         │  apply daily cap │
    │                         │   convert Gold → $HOLD  ├─────────────────►│
    │                         │◄────────────────────────┤   mint / transfer│
```

## Architecture

```
┌──────────────────────── stronghold-foundry ────────────────────────┐
│                                                                     │
│   build/            game bundling (Three.js + Vite)                 │
│   scripts/          tokenomics_calc.ts · pump_integrator.ts         │
│   .github/          CI: build game + lint tokenomics scripts        │
│                                                                     │
└───────────────┬─────────────────────────────────┬───────────────────┘
                │                                   │
        feeds the arena client            feeds the relay API
        (playable build)                  (score / convert logic)
```

---

## Tech Stack

| Layer | Technology | Status |
|---|---|---|
| Game engine | Three.js + Vite | ✅ Built |
| Frontend | Web, mobile-first, no install | ✅ Built |
| Off-chain progress | localStorage (`stronghold_save_v1`) | ✅ Built |
| Backend | Leaderboards, replay store, daily-cap tracking | 🔜 Next |
| Chain | Solana | 🔜 Phase 2 |
| Token | $HOLD — PumpFun fair launch | 🔜 Phase 2 |
| Wallet | Phantom / Solflare (optional) | 🔜 Phase 2 |

## Roadmap

| Phase | Focus |
|---|---|
| **0 — now** | Game polish; brand locked (name / ticker / domain / socials ✅) |
| **1** | Free playable web at strongholds.fun + viral X campaign |
| **2** | $HOLD fair launch (PumpFun) + weekly tournament go-live |
| **3** | NFT heroes/skins + guilds + mobile wrapper (PWA / Capacitor) |

## Quick Start

```bash
git clone https://github.com/strongholds-fun/stronghold-foundry
cd stronghold-foundry
npm install

# model the $HOLD emission vs sink balance
npx ts-node scripts/tokenomics_calc.ts

# dry-run the PumpFun fair-launch integrator
npx ts-node scripts/pump_integrator.ts --dry-run
```

## Reference Links

| Resource | URL |
|---|---|
| Play | https://strongholds.fun |
| X / Twitter | https://x.com/strongholdfun |
| Telegram | https://t.me/strongholdsfun |
| GitHub | https://github.com/strongholds-fun |

---

<div align="center">
<sub>STRONGHOLD is a game with an optional token layer, not a yield product. $HOLD is utility and status, never a promise of return. Nothing here is financial advice. Play first, wallet later.</sub>
</div>
