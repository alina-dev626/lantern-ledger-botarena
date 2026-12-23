# BotArena: Lantern Ledger — 8 deterministic bots · 30 sealed-bid orders ×2 legs · hash-verified replays · round-robin league · version diff

![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)
![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/alina-dev626/lantern-ledger-botarena/rank.svg)
![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/alina-dev626/lantern-ledger-botarena/reward.svg)

Entry for the [Build BotArena: a replayable duel arena for autonomous bots](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
bounty on [make.fun](https://make.fun).

A complete, original, playable browser app where two autonomous bot
strategies seal their bids for night-market delivery orders. It runs from
static files with no network request: one self-contained `game/index.html`,
no assets, no build step.

## The discipline: sealed-bid delivery orders

- A duel has exactly **30 delivery orders**. Each needs **1–5 capacity
  units** and pays at most **8–28 points** (the price ceiling).
- Each bot starts with **24 capacity units**. Cost is **3 points per unit**.
- On every order both bots see the order size, the price ceiling and their
  own remaining capacity, then submit one hidden integer bid, or pass.
- A bid is valid only if it is **above cost**, **not above the ceiling**,
  and the bot has enough capacity left. Invalid bids count as a pass.
- The **lowest valid bid wins**; on equal bids a fixed seat priority
  decides. The winner spends the capacity and earns **bid − cost**.
- The same 30-order sequence is then **played again with seats swapped**
  (tie priority flips with the seat). Higher total score wins; equal
  totals are a draw.

The twist that makes strategies diverge: ceilings are independent of order
size, so a 1-unit order with a 28 ceiling is gold and a 5-unit order with
an 8 ceiling cannot be won at a profit at all. Sprint burns its capacity
early and starves; Sniper waits, then monopolises the late orders at high
prices; Calculator prices capacity by scarcity and tops the league.

## Screens

1. **Arena / live duel** — choose bot A, bot B and a seed; play order by
   order with sealed bids revealed, winner, capacity bars and running
   score; play, pause, step forward and back, three speeds, full duel log.
   Seed and duel-log hash are always on screen.
2. **Replay** — open any finished duel from its seed, scrub a slider or
   step through all 60 orders, with a plain-language explanation of why
   each order was won or lost (underbid, unopposed, tie/seat priority,
   unwinnable ceiling, capacity saving). Seed + hash shown.
3. **Leaderboard** — round-robin of all 8 built-in bots: every pair, both
   seat orders, 5 seeds each (280 duels, 16,800 sealed bids), with wins,
   draws, losses, league points (3 per win, 1 per draw) and average score.
4. **Version comparison** — tune version X and version Y of the same base
   bot (margin appetite, capacity reserve), run both against the same
   three opponents on the same ten seeds, see the average-score difference
   and a table of every order where the bid or winner changed.
5. **Developer page** — the bot interface (below), a live custom-bot
   editor tested against any built-in bot, and JSON export/import of a
   full duel log with hash re-verification on import.

## Built-in bots (8, all deterministic)

| Bot | Strategy |
|---|---|
| 🐆 Sprint | Bids cost+1 to win volume before capacity runs dry |
| 🦉 Marge | Bids ceiling−1, happy to lose thin orders |
| 🦊 Taktik | Adapts margin to remaining capacity vs orders left |
| 🎲 Zufall-fix | Seeded pseudo-random margin 1–8; same seed, same bids |
| 🦅 Sniper | Passes unless margin ≥5, then bids ceiling−2 |
| 🐿️ Hoarder | Saves capacity for big orders; splurges late |
| 🪞 Mirror | Undercuts the opponent's last winning bid by 1 |
| 🧮 Calculator | Prices capacity by scarcity as the leg runs out |

## Determinism

The same seed and the same two bots always produce exactly the same duel
log. Orders come from a mulberry32 stream seeded by the duel seed; each
bot's `state.rng` is seeded from the duel seed, leg, order index and bot
id. The replay screen shows the seed and a 16-hex-digit hash of the full
log; importing an exported log re-runs the duel and verifies the hash.

## Bot interface — how to add a bot

A bot is a JavaScript function that receives the visible state and returns
an integer bid, or `null` to pass:

```js
function myBot(state) {
  // state: { leg, orderIndex, ordersLeft, size, ceiling, cost,
  //          myCapacity, oppCapacity, myScore, oppScore,
  //          seatPriority, history, rng }
  // history: [{ winner: 'me'|'opp'|null, myBid, oppBid, size, ceiling }]
  if (state.myCapacity < state.size) return null;
  const bid = state.cost + 2;
  return bid <= state.ceiling ? bid : null;
}
```

Use `state.rng()` instead of `Math.random()` to stay deterministic and
replayable. To ship a bot in the app, add one entry to the `BOTS` array in
`game/index.html` (`{id, name, face, strat, fn}`) — it then appears in
every selector, the league and the version comparison automatically. You
can also paste a bot into the Developer page and test it immediately
without editing files.

## Open it

Open `game/index.html` in desktop Chrome (or any modern browser) — no
server needed. Or run `node serve.ts` and open the printed address.
Hand in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` and writes `dossier.json`.

MIT licensed. Original work; no external assets, fonts or libraries.
