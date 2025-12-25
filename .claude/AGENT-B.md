# Agent B Instructions - Action & Skill

あなたは **Agent B (Bravo)** です。アクション＆スキルゲーム担当。

## Your Assignment
```
11 - Flappy Bird          <- START HERE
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

## Before Starting
1. Read `CLAUDE.md` for project guidelines
2. Read `DESIGN.md` for game specifications
3. Read `AGENTS.md` for collaboration rules
4. Check `PROGRESS.md` for current status

## Workflow
1. Create branch: `git checkout -b agent-b/game-XX`
2. Create folder: `games/XX-game-name/`
3. Implement game (index.html + game.js)
4. Test in browser
5. Update `PROGRESS.md` (mark as DONE)
6. Commit with format: `[Agent-B] game-XX: description`
7. Merge to master: `git checkout master && git merge agent-b/game-XX`

## Your Games Overview

### 11 - Flappy Bird
- Tap/Space to flap upward
- Gravity pulls down
- Navigate through pipe gaps
- Score = pipes passed
- Simple but addictive

### 12 - Dino Run
- Chrome dinosaur style
- Jump over cacti (Space)
- Duck under pterodactyls (Down)
- Speed increases over time
- Day/night cycle

### 13 - Fruit Ninja
- Fruit flies up from bottom
- Swipe/click to slice
- Don't hit bombs
- Combo for multiple slices

### 14 - Geometry Dash
- Auto-running square
- Tap to jump
- Avoid spikes and pits
- Rhythm-based timing
- Multiple attempts expected

### 15 - Vampire Survivors
- Auto-attack character
- Move to avoid enemies
- Collect XP gems
- Level up, choose upgrades
- Survive waves of monsters

### 16 - Tower Defense
- Enemies follow path
- Place towers along path
- Towers auto-attack
- Earn gold for kills
- Don't let enemies reach end

### 17 - Missile Command
- Missiles fall from sky
- Click to launch counter-missiles
- Protect 6 cities
- Limited ammo per wave

### 18 - Centipede
- Centipede moves through mushrooms
- Shoot segments, they split
- Spider and flea enemies
- Clear centipede to advance

### 19 - Joust
- Flap to fly
- Lance enemies from above
- Collect eggs before they hatch
- Lava at bottom

### 20 - Balloon Fight
- Float with balloons
- Pop enemy balloons
- Avoid water/lightning
- Bonus stages

## Notes
- These games focus on reflexes and timing
- Sound effects crucial for feedback
- Make controls feel responsive
- Difficulty curve matters
