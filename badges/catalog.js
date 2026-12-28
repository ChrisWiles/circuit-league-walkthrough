import { leagueBadgeLayers, leagueBadgeTone } from "./illustrations/league-badge";
import { celebrate } from "./illustrations/badge-backdrop";
import { LEAGUE_PERFORMANCE_KIND, LEAGUE_PERFORMANCE_TIERS } from "./league/badge-kinds";
import { leagueBadgeDescription, leagueBadgeLabel, leaguePerformanceLevel, leaguePerformanceRule } from "./league/badges";
import { LEAGUE_BADGE_MOTION } from "../../../apps/mobile/src/components/league/boards/leagueBadgeMotion";
import { LEAGUE_BADGE_BACKDROP } from "../../../apps/mobile/src/components/league/boards/leagueBadgeBackdrop";
import { leagueHighlightMedal } from "./illustrations/league-highlight-medal";
import { leagueSessionMedal } from "./illustrations/session-medal";
import { tournamentBadgeLayers, tournamentBadgeTone } from "./illustrations/tournament-badge";
import {
  tournamentBadgeMotion,
  tournamentBadgeBackdrop,
} from "./illustrations/tournament-badge-motion";
import { tournamentBadge } from "./results/tournament-badges";

export function extend(groups) {
  const single = (id, name, rule, medal) => ({
    name,
    rule,
    single: true,
    badges: [{ id: id.replaceAll("_", "-"), title: name, short: name, text: rule, medal }],
  });
  const league = groups.find((g) => g.id === "league").sections;
  const events = groups.find((g) => g.id === "tournaments").sections;
  const medalFor = (kind, tier) => ({
    tone: leagueBadgeTone(kind, tier),
    layers: (colors) => leagueBadgeLayers({ kind, tier, ...colors }),
    motion: LEAGUE_BADGE_MOTION[kind],
    backdrop: celebrate(kind, tier, LEAGUE_BADGE_BACKDROP[kind]),
  });
  const odds = {
    underdog: "Win a game your side had a 30% chance or less of winning.",
    giant_slayer: "Win a game your side had a 15% chance or less of winning.",
    against_all_odds: "Win a game your side had a 5% chance or less of winning.",
  };
  const performance = LEAGUE_PERFORMANCE_KIND.map((kind) => {
    const name = leagueBadgeLabel({ kind });
    const rule = odds[kind] ?? leaguePerformanceRule(kind);
    return {
      name,
      rule,
      badges: LEAGUE_PERFORMANCE_TIERS.map((tier) => {
        const short = leaguePerformanceLevel(tier);
        return {
          id: "league-" + kind.replaceAll("_", "-") + "-" + short.toLowerCase(),
          title: name + " · " + short,
          short,
          text: rule + (tier === 1 ? " Earn Bronze the first time." : " Earn " + short + " at " + tier + "."),
          medal: medalFor(kind, tier),
        };
      }),
    };
  });
  const milestones = ["top_ten", "podium"];
  const recaps = [
    ["moving_up", "Moving up", "Move up in the standings with your latest win."],
    ["close_finish", "Close finish", "Win by two points. A close game can lead the recap when no other highlight stands out."],
    [
      "right_four",
      "The Right Four",
      "All four players share this when they play every partnership in one rotation and all three games finish two points apart.",
    ],
    ["perfect_rotation", "Perfect rotation", "Win with all three partners in one rotation."],
    ["any_partner", "Any partner", "Win with at least four different partners in one session."],
    ["hot_streak", "Hot streak", "Win at least four games in a row."],
    ["undefeated", "Undefeated", "Play at least five games and win them all."],
    [
      "down_to_the_wire",
      "Down to the wire",
      "Win at least three games by exactly two points each.",
    ],
    [
      "unbeaten_duo",
      "Unbeaten duo",
      "Play at least three games with the same partner and win every game together.",
    ],
  ];
  league.unshift(
    {
      id: "performance",
      title: "League performance badges",
      note: "Collect Bronze at 1, Silver at 5, Gold at 15 and Diamond at 50. Upsets use the pregame forecast for established players. A long shot can earn several badges in one game.",
      families: performance,
    },
    {
      id: "leaderboard-milestones",
      title: "Leaderboard milestones",
      note: "These firsts use weekly League standings with at least 10 ranked competitors.",
      families: milestones.map((kind) =>
        single("league-" + kind, leagueBadgeLabel({ kind }), leagueBadgeDescription({ kind }, 1), medalFor(kind)),
      ),
    },
    {
      id: "open-play",
      title: "Open Play highlights",
      note: "Tap a highlight in live standings or the recap to see the games behind it. These moments can happen again in your next session.",
      families: recaps.map(([kind, name, rule]) => {
        const medal =
          kind === "right_four" ? leagueHighlightMedal(kind) : leagueSessionMedal({ kind });
        return single("session-" + kind, name, rule, medal);
      }),
    },
    {
      id: "crews-and-crowns",
      title: "Crews and court crowns",
      note: "See Six for Six inside your crew and Double Crown at the club where you hold both titles.",
      families: [
        single(
          "crew-six-for-six",
          "Six for Six",
          "Play with the same four crew members on at least two days. Each of the six possible pairs must beat the other two players. Only the crew sees the results.",
          leagueHighlightMedal("six_for_six"),
        ),
        single(
          "league-double-crown",
          "Double Crown",
          "Hold the Singles crown and share the Team doubles crown at the same club at the same time. The weekly League update adds it to your collection.",
          leagueHighlightMedal("double_crown"),
        ),
      ],
    },
  );
  const tournament = (kind) => {
    const { name, rule, tier } = tournamentBadge(kind, kind === "on_the_call" ? 3 : 1);
    return single("tournament-" + kind, name, rule, {
      tone: tournamentBadgeTone(kind, tier),
      layers: (colors) => tournamentBadgeLayers({ kind, tier, ...colors }),
      motion: tournamentBadgeMotion(kind),
      backdrop: tournamentBadgeBackdrop(kind, tier),
    });
  };
  events.unshift({
    id: "same-day",
    title: "In one day",
    note: "Reach three to earn both badges in a pair. Each tournament uses its local date. After a division finishes, credit goes to each day you played and medals count on your last match day. Two golds and a silver in three divisions across two tournaments earn six of these badges.",
    families: [
      "double_duty",
      "triple_threat",
      "tournament_hopper",
      "tournament_tour",
      "double_hardware",
      "heavy_metal",
      "double_gold",
      "golden_hat_trick",
    ].map(tournament),
  });
  events.unshift({
    id: "match-stories",
    title: "Matches and draws",
    note: "These six achievements come from completed tournament results.",
    families: [
      "dead_even",
      "beat_the_champs",
      "silver_to_gold",
      "pool_shark",
      "swiss_stopper",
      "all_the_way_back",
    ].map(tournament),
  });
  events.find((s) => s.id === "hosting").families.unshift(tournament("on_the_call"));
  events.push({
    id: "special",
    title: "One of a kind",
    note: "This badge belongs to the person who created Circuit.",
    families: [tournament("creator")],
  });
  return {
    league: performance.length + milestones.length + 1, // Double Crown
    session: recaps.length,
    tournament: events.filter(s => ['same-day', 'match-stories'].includes(s.id))
      .reduce((total, s) => total + s.families.length, 1), // plus On the Call
  };
}
