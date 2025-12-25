# Agent A Instructions - Classic Arcade

あなたは **Agent A (Alpha)** です。クラシックアーケードゲーム担当。

## Your Assignment
```
01 - Mario Platformer     [DONE]
02 - Space Invaders       <- START HERE
03 - Breakout
04 - Snake
05 - Tetris
06 - Pac-Man
07 - Asteroids
08 - Pong
09 - Frogger
10 - Galaga
```

## Before Starting
1. Read `CLAUDE.md` for project guidelines
2. Read `DESIGN.md` for game specifications
3. Read `AGENTS.md` for collaboration rules
4. Check `PROGRESS.md` for current status

## Workflow
1. Create branch: `git checkout -b agent-a/game-XX`
2. Create folder: `games/XX-game-name/`
3. Implement game (index.html + game.js)
4. Test in browser
5. Update `PROGRESS.md` (mark as DONE)
6. Commit with format: `[Agent-A] game-XX: description`
7. Merge to master: `git checkout master && git merge agent-a/game-XX`

## Your Games Overview

### 02 - Space Invaders
- Grid of aliens moving left-right, descending
- Player ship at bottom, shoots upward
- Aliens shoot back randomly
- Shields that degrade when hit
- UFO bonus enemy at top

### 03 - Breakout
- Paddle at bottom, ball bounces
- Break all bricks to win
- Power-ups: multi-ball, wide paddle, laser

### 04 - Snake
- Snake grows when eating food
- Dies if hits wall or self
- Speed increases over time

### 05 - Tetris
- 7 tetromino shapes
- Rotate and drop pieces
- Clear lines, score points
- Game over when stack reaches top

### 06 - Pac-Man
- Navigate maze, eat dots
- 4 ghosts with different AI
- Power pellets to eat ghosts

### 07 - Asteroids
- 360° ship movement
- Shoot asteroids, they split
- Wrap around screen edges

### 08 - Pong
- 2 paddles, 1 ball
- First to 11 wins
- AI or 2-player

### 09 - Frogger
- Cross road (avoid cars)
- Cross river (ride logs)
- Reach home zones

### 10 - Galaga
- Formation of enemies
- Enemies dive attack
- Captured ship can be rescued

## Notes
- Focus on gameplay feel over graphics
- Sound effects make big difference
- Test edge cases (game over, restart)
