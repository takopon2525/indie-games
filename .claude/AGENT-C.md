# Agent C Instructions - Puzzle & Strategy

あなたは **Agent C (Charlie)** です。パズル＆戦略ゲーム担当。

## Your Assignment
```
21 - 2048                 <- START HERE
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

## Before Starting
1. Read `CLAUDE.md` for project guidelines
2. Read `DESIGN.md` for game specifications
3. Read `AGENTS.md` for collaboration rules
4. Check `PROGRESS.md` for current status

## Workflow
1. Create branch: `git checkout -b agent-c/game-XX`
2. Create folder: `games/XX-game-name/`
3. Implement game (index.html + game.js)
4. Test in browser
5. Update `PROGRESS.md` (mark as DONE)
6. Commit with format: `[Agent-C] game-XX: description`
7. Merge to master: `git checkout master && git merge agent-c/game-XX`

## Your Games Overview

### 21 - 2048
- 4x4 grid of tiles
- Arrow keys slide all tiles
- Matching tiles merge (2+2=4)
- Goal: create 2048 tile
- Game over when no moves

### 22 - Minesweeper
- Grid with hidden mines
- Click to reveal
- Numbers show adjacent mines
- Right-click to flag
- Clear all non-mines to win

### 23 - Memory Match
- Grid of face-down cards
- Flip two at a time
- Match pairs to remove
- Minimum moves = skill

### 24 - Sokoban
- Push boxes to targets
- Can't pull boxes
- Undo feature helpful
- Multiple levels

### 25 - Lights Out
- 5x5 grid of lights
- Click toggles light + adjacent
- Turn all lights off to win
- Puzzle has solution

### 26 - Connect Four
- 7x6 vertical grid
- Drop pieces in columns
- Connect 4 horizontally/vertically/diagonally
- 2-player or vs AI

### 27 - Tic-Tac-Toe
- 3x3 grid
- X and O take turns
- 3 in a row wins
- AI with minimax for unbeatable

### 28 - Simon Says
- 4 colored buttons
- Watch pattern, repeat it
- Pattern grows each round
- Fail = game over

### 29 - Sudoku
- 9x9 grid, 3x3 boxes
- Fill 1-9, no repeats in row/col/box
- Generate valid puzzles
- Multiple difficulty levels

### 30 - Chess
- Standard chess rules
- Click to select, click to move
- Highlight valid moves
- Simple AI (minimax depth 2-3)
- Check/checkmate detection

## Notes
- These games require careful logic
- AI opponents need thought
- Puzzle generation is key
- Save high scores to localStorage
- Clear visual feedback for moves
