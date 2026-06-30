# Changelog

All notable changes to **stronghold-foundry** are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]
### Added
- $HOLD tokenomics simulation script (`scripts/tokenomics_calc.ts`) modelling EARN faucets vs SINK drains against the `SINK ≥ EARN` target.
- PumpFun fair-launch integrator skeleton (`scripts/pump_integrator.ts`).
- CI workflow building the game bundle and linting tokenomics scripts.

### Changed
- Daily wallet cap default set to 100 $HOLD/day pending tokenomics review.

## [0.3.0] - 2026-05-01
### Added
- Meta-progression layer wired into save profile (Workshop high tiers reserved for $HOLD).
- Replay capture hooks for anti-cheat leaderboard verification.

## [0.2.0] - 2026-03-15
### Added
- 8 dungeons across 6 biomes, 6 tower types, 11 enemy types.
- Lobby with live 3D dungeon thumbnails, Workshop skill tree, Records wall.

### Fixed
- Free-drag tower placement collision against winding path geometry.

## [0.1.0] - 2026-02-01
### Added
- Initial Three.js + Vite game scaffold, core wave loop, localStorage save.
