/**
 * STRONGHOLD — $HOLD Tokenomics Simulator
 *
 * Models the EARN (faucet) vs SINK (drain) balance for $HOLD against the
 * project's hard rule: SINK >= EARN (deflationary lean).
 *
 * EARN is deliberately capped and skill-gated. SINK must outpace it.
 * This script is an off-chain planning tool, not on-chain logic.
 *
 * Run: npx ts-node scripts/tokenomics_calc.ts
 */

/** Daily faucet sources (per active wallet, in $HOLD). */
interface EarnConfig {
  dailyDungeonClearCap: number; // hard daily wallet cap kills bot-farming
  weeklyTournamentPool: number; // split across top finishers (skill-based)
  garrisonStakingApr: number;   // fraction, fee-pool funded (not pure inflation)
  referralBonus: number;        // one-time, per referred friend who clears D1
}

/** Daily sink sinks (per active wallet, in $HOLD). */
interface SinkConfig {
  workshopUpgradeBurn: number;  // permanent high-tier upgrades
  nftMintBurn: number;          // hero / tower skin mint (burn or treasury)
  pvpEntryFee: number;          // feeds zero-sum prize pool
  cosmeticsBurn: number;        // island themes, core skins, emotes
  prestigeRerollBurn: number;   // difficulty re-roll for extra rewards
}

const EARN: EarnConfig = {
  dailyDungeonClearCap: 100,
  weeklyTournamentPool: 50_000,
  garrisonStakingApr: 0.12,
  referralBonus: 25,
};

const SINK: SinkConfig = {
  workshopUpgradeBurn: 60,
  nftMintBurn: 40,
  pvpEntryFee: 30,
  cosmeticsBurn: 20,
  prestigeRerollBurn: 15,
};

/**
 * Estimate average daily EARN per active wallet.
 * Tournament pool and staking are amortized to a per-day, per-wallet figure.
 */
function dailyEarnPerWallet(activeWallets: number, stakedBalance: number): number {
  const tournamentPerDay = EARN.weeklyTournamentPool / 7 / Math.max(activeWallets, 1);
  const stakingPerDay = (stakedBalance * EARN.garrisonStakingApr) / 365;
  const referralAmortized = EARN.referralBonus / 30; // assume ~1 referral / month
  return EARN.dailyDungeonClearCap + tournamentPerDay + stakingPerDay + referralAmortized;
}

/** Estimate average daily SINK per active, engaged wallet. */
function dailySinkPerWallet(): number {
  return (
    SINK.workshopUpgradeBurn +
    SINK.nftMintBurn +
    SINK.pvpEntryFee +
    SINK.cosmeticsBurn +
    SINK.prestigeRerollBurn
  );
}

function report(activeWallets: number, avgStaked: number): void {
  const earn = dailyEarnPerWallet(activeWallets, avgStaked);
  const sink = dailySinkPerWallet();
  const ratio = sink / earn;

  console.log(`\n=== $HOLD EARN vs SINK (per active wallet / day) ===`);
  console.log(`Active wallets:        ${activeWallets.toLocaleString()}`);
  console.log(`Avg staked balance:    ${avgStaked.toLocaleString()} $HOLD`);
  console.log(`Daily EARN:            ${earn.toFixed(2)} $HOLD`);
  console.log(`Daily SINK:            ${sink.toFixed(2)} $HOLD`);
  console.log(`SINK / EARN ratio:     ${ratio.toFixed(2)}x`);
  console.log(
    ratio >= 1
      ? `✅ PASS — deflationary lean holds (SINK >= EARN).`
      : `⚠️  FAIL — tighten caps or raise sinks. SINK must outpace EARN.`
  );
}

// Scenario sweep — verify the rule holds across population sizes.
report(1_000, 500);
report(10_000, 1_200);
report(50_000, 3_000);
