# Ember Coast Kart Cup

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![Rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/TingFengxiang/makefun-best-kart-racer-game/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![Reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/TingFengxiang/makefun-best-kart-racer-game/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Take the teal number 08 kart from the last row to the front in three laps of a seaside circuit. Chase seven rivals past the lighthouse, charge a turbo through the bends and cross the checkered stripe before the pack.

## Play offline

Open `game/index.html` directly in a modern browser. Alternatively run `python3 -m http.server 8000 --directory game` from the repository and open `localhost:8000`. The game draws every frame on a canvas and synthesizes its sounds after the first click or keypress. It needs no downloads or build step. A landscape window works best.

## Controls

| Action | Keyboard | Mouse or touch |
| --- | --- | --- |
| Start or race again | Enter | Select the yellow button |
| Accelerate | W or ↑ | Hold on the track |
| Steer | A / D or ← / → | Move while holding, toward either side |
| Brake and reverse | S or ↓ | Drag down while holding |
| Drift and release turbo | Hold Shift or Space while turning, then release | Drag up while steering, then return to the original height |
| Use item | E or Ctrl | Click the track or select the item slot |
| Pause or resume | P or Esc | Pause or Resume button |
| Toggle audio | M | Speaker button |
| Restart | R | Circular arrow button |

## Race and items

The lights count down from three. Each lap passes three intermediate timing gates before the finish. The standings follow distance, with finished drivers ranked by time. At the flag, any drivers still racing are listed by their remaining distance.

Drive through a golden mystery crate with an empty slot for one of four pickups.

- **Rocket Boost** fires both exhausts for a burst of speed.
- **Bubble Shield** absorbs one collision.
- **Confetti Bomb** leaves a trap behind you that spins the first rival to hit it.
- **Magnet Star** pulls the kart toward the racing line and increases its speed for four seconds.

The four frozen views in `shots.json` use the same canvas renderer as the race. Open the game without a query string to play.

## License

Released under the MIT License. See [LICENSE](LICENSE).

## Driving tips

Aim for the inside of the bend before turning in. The bar below the speedometer fills as you slide. Once it turns yellow, straighten the kart or release drift to fire a mini-turbo. Save a rocket for the exit of a bend, where you can line up the next set of orange boost arrows. If you lead the field, drop a bomb on the racing line just beyond a crate row.
