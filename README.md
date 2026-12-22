# Ember Coast Kart Cup

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![Rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/TingFengxiang/makefun-best-kart-racer-game/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![Reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/TingFengxiang/makefun-best-kart-racer-game/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Seven rivals, three laps and one last sunset. Start at the back of the grid and chase the pack past a striped lighthouse, beach huts and palm-lined switchbacks. Everything on the circuit is drawn on one canvas. Web Audio synthesizes the engine and sound effects locally.

## Play offline

Open `game/index.html` directly in a desktop browser. You can also run `node serve.ts` from the repository with a recent Node.js version and open the local address it prints. No packages or build step are needed.

| Action | Controls |
| --- | --- |
| Start or race again | Enter or click the start button |
| Accelerate | W or ↑ |
| Brake and reverse | Hold S or ↓ |
| Steer | A / D or ← / → |
| Drift | Hold Shift or Space while steering at speed. Release for a mini turbo once sparks build up |
| Use item | E, Ctrl or click |
| Pause and resume | P, Esc or the pause button |
| Mute | M or the speaker |
| Restart from the grid | R or the circular arrow |

For mouse-only play, click Start for automatic acceleration. Move left or right of centre to steer, hold farther out to drift and return to centre to straighten. Click the item slot to fire. A movement key switches back to keyboard driving.

## Race guide

Watch the map and position tower to find the leader. Steer into bends to counter the outward pull, avoid losing speed on the verge and hit orange chevrons for a burst of speed. Each lap requires all three intermediate checkpoints before the finish stripe. At the flag, the board shows times for finishers and metres remaining for racers still on the circuit.

Drive through a glowing question crate with an empty slot to collect one random item.

| Item | Effect |
| --- | --- |
| Rocket Boost | Lights both exhausts for a burst of speed |
| Bubble Shield | Absorbs one collision |
| Confetti Bomb | Drops a charge behind you that spins a rival on contact |
| Magnet Star | Pulls you toward the racing line and adds speed for a few seconds |

The four frozen camera views use `?shot=grid`, `?shot=race`, `?shot=item` and `?shot=finish`. Remove the query to play.

## License

MIT. See [LICENSE](LICENSE) for the full terms.
