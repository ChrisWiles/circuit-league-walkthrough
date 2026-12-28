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
  const recaps = [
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
      id: "open-play",
      title: "Open Play highlights",
      note: "Tap a medal in a finished session to see the games behind it. You can earn these again at your next session.",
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
}
