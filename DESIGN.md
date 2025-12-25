# Design Document - 30 Indie Games

## Visual Style
- **Theme**: Dark background with neon/vibrant accents
- **Colors**:
  - Background: `#1a1a2e`, `#16213e`
  - Primary: `#e94560` (red/pink)
  - Secondary: `#0f3460` (dark blue)
  - Accent: `#ffd700` (gold), `#00ff88` (green)
- **Font**: System fonts (Arial, sans-serif)
- **Canvas Size**: 800x500 (16:10 ratio)

## Game Categories & Ideas

### Classic Arcade (01-10)
| # | Game | Description | Difficulty |
|---|------|-------------|------------|
| 01 | Mario Platformer | Side-scrolling platformer with power-ups | Done |
| 02 | Space Invaders | Classic alien shooter | Easy |
| 03 | Breakout | Brick breaker with power-ups | Easy |
| 04 | Snake | Growing snake, eat food | Easy |
| 05 | Tetris | Falling block puzzle | Medium |
| 06 | Pac-Man | Maze chase, eat dots | Medium |
| 07 | Asteroids | 360° shooter, destroy rocks | Medium |
| 08 | Pong | 2P or vs AI paddle game | Easy |
| 09 | Frogger | Cross the road/river | Medium |
| 10 | Galaga | Formation shooter with dive attacks | Medium |

### Action & Skill (11-20)
| # | Game | Description | Difficulty |
|---|------|-------------|------------|
| 11 | Flappy Bird | Tap to fly through pipes | Easy |
| 12 | Dino Run | Chrome dino-style endless runner | Easy |
| 13 | Fruit Ninja | Swipe to slice fruit | Medium |
| 14 | Geometry Dash | Rhythm-based platformer | Hard |
| 15 | Vampire Survivors | Bullet hell survival | Hard |
| 16 | Tower Defense | Place towers, stop waves | Medium |
| 17 | Missile Command | Defend cities from missiles | Medium |
| 18 | Centipede | Shoot the centipede | Medium |
| 19 | Joust | Flying mount combat | Medium |
| 20 | Balloon Fight | Float and pop balloons | Easy |

### Puzzle & Strategy (21-30)
| # | Game | Description | Difficulty |
|---|------|-------------|------------|
| 21 | 2048 | Slide tiles, merge numbers | Easy |
| 22 | Minesweeper | Find the mines | Easy |
| 23 | Memory Match | Card matching game | Easy |
| 24 | Sokoban | Push boxes to targets | Medium |
| 25 | Lights Out | Toggle lights puzzle | Easy |
| 26 | Connect Four | 4 in a row | Easy |
| 27 | Tic-Tac-Toe | 3 in a row with AI | Easy |
| 28 | Simon Says | Memory pattern game | Easy |
| 29 | Sudoku | Number puzzle | Medium |
| 30 | Chess | Classic chess with AI | Hard |

## Audio Design
All sounds generated with Web Audio API:
- `jump`: Rising frequency
- `shoot`: Short burst
- `explosion`: Noise decay
- `pickup`: Double beep (coin sound)
- `hit`: Low thud
- `victory`: Ascending melody
- `defeat`: Descending melody

## Control Schemes
- **Arrows/WASD**: Movement
- **Space**: Primary action (jump/shoot/confirm)
- **X/Shift**: Secondary action
- **P/Escape**: Pause
- **R**: Restart
- **Touch**: Tap/swipe for mobile

## State Machine (Common)
```
MENU -> PLAYING -> PAUSED -> PLAYING
              |-> GAME_OVER -> MENU
              |-> VICTORY -> MENU
```

## Scoring System
- Display current score prominently
- Track high score (localStorage)
- Show score popups for feedback

## Performance Targets
- 60 FPS on modern browsers
- No memory leaks (clean up intervals/timeouts)
- Efficient collision detection (spatial partitioning if needed)
