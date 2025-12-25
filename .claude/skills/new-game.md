# Skill: Create New Game

## Trigger
User requests to create a new game (e.g., "インベーダーゲームを作って", "create snake game")

## Steps

1. **Check DESIGN.md** for game number and details
2. **Create folder**: `games/XX-game-name/`
3. **Create index.html** with standard template:
   - Dark theme styling
   - Canvas 800x500
   - Score display
   - Control hints
4. **Create game.js** with:
   - Game state management
   - Input handling
   - Game loop (requestAnimationFrame)
   - Collision detection
   - Audio system (copy from shared pattern)
   - Draw functions
   - Start/GameOver/Victory screens
5. **Update CLAUDE.md** progress checklist
6. **Update DESIGN.md** if needed
7. **Commit** with descriptive message

## HTML Template
```html
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Game Name]</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #1a1a2e;
            font-family: Arial, sans-serif;
        }
        #gameContainer { text-align: center; }
        canvas {
            border: 4px solid #e94560;
            border-radius: 8px;
            box-shadow: 0 0 20px rgba(233, 69, 96, 0.5);
        }
        #info { color: #fff; margin-top: 15px; font-size: 14px; }
        #score { color: #ffd700; font-size: 18px; margin-top: 10px; }
    </style>
</head>
<body>
    <div id="gameContainer">
        <canvas id="game" width="800" height="500"></canvas>
        <div id="score">SCORE: 0</div>
        <div id="info">[Controls here]</div>
    </div>
    <script src="game.js"></script>
</body>
</html>
```

## Game.js Structure
```javascript
// [Game Name]
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

// Audio System
const Audio = { /* ... */ };

// Game State
let state = 'menu'; // menu, playing, paused, gameover, victory
let score = 0;

// Input
const keys = {};
document.addEventListener('keydown', e => { keys[e.code] = true; });
document.addEventListener('keyup', e => { keys[e.code] = false; });

// Game Objects
// ...

// Update
function update() { /* ... */ }

// Draw
function draw() { /* ... */ }

// Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
```

## Checklist
- [ ] Game is playable standalone (open index.html)
- [ ] Has start screen with instructions
- [ ] Has game over screen with score
- [ ] Restart works (R key)
- [ ] Score displays correctly
- [ ] Sound effects work
- [ ] No console errors
