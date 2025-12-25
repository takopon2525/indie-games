# Multi-Agent Development Guide

3つのClaude Code AIで30本のゲームを並行開発する。

## Agent Assignments

### Agent A (Alpha) - Classic Arcade
担当: 01-10 (10本)
```
01 - Mario Platformer     [DONE]
02 - Space Invaders
03 - Breakout
04 - Snake
05 - Tetris
06 - Pac-Man
07 - Asteroids
08 - Pong
09 - Frogger
10 - Galaga
```

### Agent B (Bravo) - Action & Skill
担当: 11-20 (10本)
```
11 - Flappy Bird
12 - Dino Run
13 - Fruit Ninja
14 - Geometry Dash
15 - Vampire Survivors
16 - Tower Defense
17 - Missile Command
18 - Centipede
19 - Joust
20 - Balloon Fight
```

### Agent C (Charlie) - Puzzle & Strategy
担当: 21-30 (10本)
```
21 - 2048
22 - Minesweeper
23 - Memory Match
24 - Sokoban
25 - Lights Out
26 - Connect Four
27 - Tic-Tac-Toe
28 - Simon Says
29 - Sudoku
30 - Chess
```

## Collaboration Rules

### Git Workflow
1. **各Agentは自分の担当ゲームフォルダのみ編集**
2. **ブランチ戦略**:
   - `agent-a/game-XX` - Agent Aの作業ブランチ
   - `agent-b/game-XX` - Agent Bの作業ブランチ
   - `agent-c/game-XX` - Agent Cの作業ブランチ
3. **コンフリクト回避**:
   - 共有ファイル（CLAUDE.md, README.md等）の編集は最小限に
   - 進捗更新は `PROGRESS.md` に追記形式で

### Commit Message Format
```
[Agent-X] game-XX: Short description

Longer description if needed.

🎮 Generated with [Claude Code](https://claude.com/claude-code)
Co-Authored-By: Claude <noreply@anthropic.com>
```

### File Ownership
| File/Folder | Owner | Others |
|-------------|-------|--------|
| `games/01-10/` | Agent A | Read only |
| `games/11-20/` | Agent B | Read only |
| `games/21-30/` | Agent C | Read only |
| `PROGRESS.md` | All | Append only |
| `shared/` | All | Coordinate |
| `CLAUDE.md` | All | Avoid edits |
| `DESIGN.md` | All | Avoid edits |

## Progress Tracking

### PROGRESS.md Format
各Agentは完了時に追記:
```markdown
## 2024-XX-XX
- [Agent-A] 02-space-invaders: DONE
- [Agent-B] 11-flappy-bird: DONE
```

### Status Codes
- ` ` (空白) - Not started
- `WIP` - Work in progress
- `DONE` - Completed
- `BLOCKED` - 問題あり

## Communication Protocol

### Starting Work
作業開始時、PROGRESS.mdに記載:
```markdown
- [Agent-X] XX-game-name: WIP (started)
```

### Completing Work
完了時:
```markdown
- [Agent-X] XX-game-name: DONE
```

### Shared Code Request
共通コード(shared/)が必要な場合:
```markdown
- [Agent-X] REQUEST: Need audio.js for sound effects
```

## Quality Checklist
各ゲーム完了前に確認:
- [ ] index.html opens without errors
- [ ] Game is playable start to finish
- [ ] Score displays correctly
- [ ] Restart (R key) works
- [ ] Game over condition works
- [ ] Basic sound effects work
- [ ] No console errors

## Quick Reference

### My Folder Structure
```
games/XX-game-name/
├── index.html    # Entry point
└── game.js       # Game logic
```

### Standard Canvas Size
- Width: 800px
- Height: 500px

### Common Controls
- Arrows/WASD: Move
- Space: Action
- R: Restart
- P/Esc: Pause
