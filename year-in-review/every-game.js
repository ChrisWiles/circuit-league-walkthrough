// How the app draws every game of a year: built from packages/shared/src/recaps/every-game.ts, don't edit.
var everyGameRules = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../tmp/claude-0/-home-user/1ed773d7-896d-52a4-8dcf-e64bedadd5b8/scratchpad/eg/entry.ts
  var entry_exports = {};
  __export(entry_exports, {
    EVERY_GAME_COLORS: () => EVERY_GAME_COLORS,
    everyGameRects: () => everyGameRects,
    everyGameTally: () => everyGameTally,
    everyGameTiming: () => everyGameTiming,
    yearReviewEveryGame: () => yearReviewEveryGame
  });

  // ../../../tmp/claude-0/-home-user/1ed773d7-896d-52a4-8dcf-e64bedadd5b8/scratchpad/eg/league/point-differential.ts
  function leaguePointDifferentialPercentage(pointsFor, pointsAgainst) {
    const total = pointsFor + pointsAgainst;
    return total > 0 ? (pointsFor - pointsAgainst) / total * 100 : null;
  }

  // ../../../tmp/claude-0/-home-user/1ed773d7-896d-52a4-8dcf-e64bedadd5b8/scratchpad/eg/schemas/year-in-review.ts
  var YEAR_IN_REVIEW = 2027;

  // ../../../tmp/claude-0/-home-user/1ed773d7-896d-52a4-8dcf-e64bedadd5b8/scratchpad/eg/recaps/year-in-review.ts
  var YEAR_REVIEW_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // ../../../tmp/claude-0/-home-user/1ed773d7-896d-52a4-8dcf-e64bedadd5b8/scratchpad/eg/recaps/every-game.ts
  var EVERY_GAME_COLORS = {
    won: "#CCFF48",
    lost: "#FF6257",
    stopped: "#9FB0C3",
    biggest: "#FFFFFF"
  };
  function monthsBetween(first, last) {
    const keys = [];
    let [year, month] = first.split("-").map(Number);
    for (; ; ) {
      const key = `${year}-${String(month).padStart(2, "0")}`;
      if (key > last) return keys;
      keys.push(key);
      month += 1;
      if (month > 12) {
        month = 1;
        year += 1;
      }
    }
  }
  function buildEveryGame(played, first, last) {
    const byMonth = new Map(played.map((entry) => [entry.month, entry.games]));
    const months = monthsBetween(first, last).map((key) => ({
      key,
      label: YEAR_REVIEW_MONTHS[Number(key.slice(5)) - 1],
      games: byMonth.get(key)?.length ?? 0
    }));
    const bars = [];
    let biggest = null;
    months.forEach(({ key }, month) => {
      byMonth.get(key)?.forEach(([own, other, won, stopped], column) => {
        const size = stopped ? 0 : Math.abs(leaguePointDifferentialPercentage(own, other) ?? 0) / 100;
        if (won && !stopped && (!biggest || size > biggest.size))
          biggest = { bar: bars.length, size, own, other };
        bars.push({ month, column, won, size });
      });
    });
    if (bars.length < 2) return null;
    const best = biggest;
    const total = everyGameTally(bars, bars.length);
    return {
      bars,
      months,
      biggest: best && { bar: best.bar, caption: `Biggest win ${best.own}–${best.other}` },
      spoken: [
        `Every game you played. ${total.games} games, ${total.won} won, ${total.lost} lost${total.stopped ? `, ${total.stopped} stopped early` : ""}`,
        months.filter((month) => month.games).map((month) => `${month.label} ${month.games}`).join(", "),
        best && `Biggest win ${best.own} to ${best.other}`
      ].filter(Boolean).join(". ")
    };
  }
  function everyGameTally(bars, shown) {
    const tally = { games: 0, won: 0, lost: 0, stopped: 0, months: /* @__PURE__ */ new Map() };
    for (const bar of bars.slice(0, shown)) {
      tally.games += 1;
      if (bar.won === null) tally.stopped += 1;
      else if (bar.won) tally.won += 1;
      else tally.lost += 1;
      tally.months.set(bar.month, (tally.months.get(bar.month) ?? 0) + 1);
    }
    return tally;
  }
  function yearReviewEveryGame({
    everyGame
  }) {
    return everyGame ? buildEveryGame(everyGame, `${YEAR_IN_REVIEW}-01`, `${YEAR_IN_REVIEW}-12`) : null;
  }
  var BEAT_LIMIT = 12;
  var BEAT_MS = 450;
  function everyGameTiming(count) {
    const isFew = count <= BEAT_LIMIT;
    const arriveMs = isFew ? BEAT_MS * count : Math.max(2600, Math.min(4600, 2300 + count * 7));
    const starts = [];
    if (isFew) for (let bar = 0; bar < count; bar += 1) starts.push(bar * BEAT_MS);
    else
      for (let step = 0; starts.length < count; step += 1) {
        const t = Math.min(1, step / 2e3);
        const rush = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
        while (starts.length < count && (0.35 * t + 0.65 * rush) * count >= starts.length)
          starts.push(t * arriveMs);
      }
    const biggestAt = arriveMs + 450;
    const biggestMs = 900;
    return { starts, growMs: isFew ? 420 : 320, biggestAt, biggestMs, endMs: biggestAt + biggestMs };
  }
  function everyGameRects({ bars, months }, width, rowHeight) {
    const busiest = Math.max(1, ...months.map((month) => month.games));
    const step = Math.min(width / busiest, 34, rowHeight * 0.45);
    const barWidth = Math.min(step * 0.62, 18, rowHeight * 0.2);
    return bars.map((bar) => ({
      x: bar.column * step + (step - barWidth) / 2,
      middle: rowHeight * (bar.month + 0.5 + (bar.won === null ? 0 : bar.won ? -0.05 : 0.05)),
      width: barWidth,
      height: Math.max(barWidth, bar.size * rowHeight * 0.86)
    }));
  }
  return __toCommonJS(entry_exports);
})();
