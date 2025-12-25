# Indie Games Collection

30本のブラウザゲームを作成するプロジェクト。
**3つのClaude Code AIで並行開発中。**

## Multi-Agent Setup
- See `AGENTS.md` for collaboration rules
- See `PROGRESS.md` for current status
- See `.claude/AGENT-X.md` for your specific instructions

## Tech Stack
- Pure JavaScript (ES6+)
- HTML5 Canvas
- Web Audio API for sound effects
- No external dependencies (vanilla only)

## Project Structure
```
indie-games/
├── CLAUDE.md           # This file
├── README.md           # Project overview & game list
├── DESIGN.md           # Design principles & patterns
├── .claude/
│   └── skills/         # Reusable skills for game development
├── shared/             # Shared utilities (if needed)
│   ├── audio.js        # Common audio system
│   └── utils.js        # Common utilities
└── games/
    ├── 01-mario-platformer/
    ├── 02-space-invaders/
    ├── ...
    └── 30-xxx/
```

## Game Folder Convention
Each game folder contains:
- `index.html` - Entry point
- `game.js` - Main game logic
- `README.md` - Game-specific docs (optional)

## Naming Convention
- Folders: `XX-game-name` (zero-padded number + kebab-case)
- Files: lowercase with hyphens

## Development Guidelines
1. Each game must be self-contained (playable by opening index.html)
2. No build tools required
3. Mobile-friendly controls when possible
4. Consistent UI style across games (dark theme, neon accents)
5. All games must have: start screen, game over, restart functionality

## Common Patterns
- Game loop: `requestAnimationFrame`
- Input: keyboard events stored in `keys` object
- Collision: AABB (Axis-Aligned Bounding Box)
- Audio: Web Audio API oscillator-based sound effects

## Current Progress
- [x] 01 - Mario Platformer
- [ ] 02 - Space Invaders
- [ ] 03-30 - TBD

## Commands
- Test game: Open `games/XX-game-name/index.html` in browser
- New game: Create folder, copy template, implement
