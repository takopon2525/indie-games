// Super Jump Game - Mario-style Platformer

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

// Game state
let score = 0;
let gameOver = false;
let cameraX = 0;

// Player
const player = {
    x: 100,
    y: 300,
    width: 32,
    height: 40,
    vx: 0,
    vy: 0,
    speed: 5,
    jumpForce: -14,
    onGround: false,
    direction: 1,
    frame: 0,
    frameTimer: 0
};

// Physics
const gravity = 0.6;
const friction = 0.8;

// Input
const keys = {};

// Level data
const platforms = [
    // Ground
    { x: 0, y: 460, width: 600, height: 40, type: 'ground' },
    { x: 700, y: 460, width: 400, height: 40, type: 'ground' },
    { x: 1200, y: 460, width: 800, height: 40, type: 'ground' },

    // Floating platforms
    { x: 250, y: 350, width: 100, height: 20, type: 'brick' },
    { x: 400, y: 280, width: 100, height: 20, type: 'brick' },
    { x: 550, y: 350, width: 100, height: 20, type: 'brick' },
    { x: 800, y: 320, width: 120, height: 20, type: 'brick' },
    { x: 1000, y: 250, width: 100, height: 20, type: 'brick' },
    { x: 1150, y: 350, width: 150, height: 20, type: 'brick' },
    { x: 1400, y: 280, width: 100, height: 20, type: 'brick' },
    { x: 1600, y: 350, width: 200, height: 20, type: 'brick' },

    // Question blocks
    { x: 300, y: 220, width: 40, height: 40, type: 'question', hit: false },
    { x: 900, y: 200, width: 40, height: 40, type: 'question', hit: false },
    { x: 1300, y: 180, width: 40, height: 40, type: 'question', hit: false },
];

// Coins
let coins = [
    { x: 270, y: 320, collected: false },
    { x: 310, y: 320, collected: false },
    { x: 420, y: 250, collected: false },
    { x: 460, y: 250, collected: false },
    { x: 820, y: 290, collected: false },
    { x: 860, y: 290, collected: false },
    { x: 900, y: 290, collected: false },
    { x: 1020, y: 220, collected: false },
    { x: 1180, y: 320, collected: false },
    { x: 1220, y: 320, collected: false },
    { x: 1420, y: 250, collected: false },
    { x: 1650, y: 320, collected: false },
    { x: 1700, y: 320, collected: false },
    { x: 1750, y: 320, collected: false },
];

// Enemies
let enemies = [
    { x: 450, y: 420, width: 32, height: 32, vx: -1, alive: true },
    { x: 750, y: 420, width: 32, height: 32, vx: -1, alive: true },
    { x: 1100, y: 420, width: 32, height: 32, vx: 1, alive: true },
    { x: 1350, y: 420, width: 32, height: 32, vx: -1, alive: true },
    { x: 1700, y: 420, width: 32, height: 32, vx: -1, alive: true },
];

// Particles
let particles = [];

// Event listeners
document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'Space') e.preventDefault();
    if (e.code === 'KeyR') restartGame();
});

document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

// Restart game
function restartGame() {
    player.x = 100;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;
    player.onGround = false;
    score = 0;
    gameOver = false;
    cameraX = 0;

    coins.forEach(c => c.collected = false);
    enemies.forEach(e => {
        e.alive = true;
        e.x = e.startX || e.x;
    });
    enemies[0].x = 450; enemies[0].startX = 450;
    enemies[1].x = 750; enemies[1].startX = 750;
    enemies[2].x = 1100; enemies[2].startX = 1100;
    enemies[3].x = 1350; enemies[3].startX = 1350;
    enemies[4].x = 1700; enemies[4].startX = 1700;

    platforms.forEach(p => { if (p.type === 'question') p.hit = false; });
    particles = [];
}

// Collision detection
function collides(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

// Create particles
function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            life: 30,
            color: color,
            size: Math.random() * 4 + 2
        });
    }
}

// Update game
function update() {
    if (gameOver) return;

    // Player input
    if (keys['ArrowLeft'] || keys['KeyA']) {
        player.vx = -player.speed;
        player.direction = -1;
    } else if (keys['ArrowRight'] || keys['KeyD']) {
        player.vx = player.speed;
        player.direction = 1;
    } else {
        player.vx *= friction;
    }

    // Jump
    if ((keys['Space'] || keys['ArrowUp'] || keys['KeyW']) && player.onGround) {
        player.vy = player.jumpForce;
        player.onGround = false;
    }

    // Apply gravity
    player.vy += gravity;

    // Move player
    player.x += player.vx;
    player.y += player.vy;

    // Animation
    if (Math.abs(player.vx) > 0.5) {
        player.frameTimer++;
        if (player.frameTimer > 6) {
            player.frame = (player.frame + 1) % 4;
            player.frameTimer = 0;
        }
    } else {
        player.frame = 0;
    }

    // Platform collision
    player.onGround = false;
    for (let platform of platforms) {
        if (collides(player, platform)) {
            // From top
            if (player.vy > 0 && player.y + player.height - player.vy <= platform.y) {
                player.y = platform.y - player.height;
                player.vy = 0;
                player.onGround = true;
            }
            // From bottom
            else if (player.vy < 0 && player.y - player.vy >= platform.y + platform.height) {
                player.y = platform.y + platform.height;
                player.vy = 0;

                // Hit question block
                if (platform.type === 'question' && !platform.hit) {
                    platform.hit = true;
                    score += 100;
                    createParticles(platform.x + 20, platform.y, '#ffd700', 10);
                }
            }
            // From sides
            else if (player.vx > 0 && player.x + player.width - player.vx <= platform.x) {
                player.x = platform.x - player.width;
            } else if (player.vx < 0 && player.x - player.vx >= platform.x + platform.width) {
                player.x = platform.x + platform.width;
            }
        }
    }

    // Coin collection
    for (let coin of coins) {
        if (!coin.collected) {
            const coinBox = { x: coin.x, y: coin.y, width: 20, height: 20 };
            if (collides(player, coinBox)) {
                coin.collected = true;
                score += 50;
                createParticles(coin.x + 10, coin.y + 10, '#ffd700', 8);
            }
        }
    }

    // Enemy update and collision
    for (let enemy of enemies) {
        if (!enemy.alive) continue;

        enemy.x += enemy.vx;

        // Enemy platform collision (simple)
        let onPlatform = false;
        for (let platform of platforms) {
            if (platform.type === 'ground') {
                if (enemy.x + enemy.width > platform.x && enemy.x < platform.x + platform.width) {
                    if (enemy.y + enemy.height >= platform.y) {
                        enemy.y = platform.y - enemy.height;
                        onPlatform = true;
                    }
                }
            }
        }

        // Turn around at edges
        if (enemy.x < 50 || enemy.x > 1900) {
            enemy.vx *= -1;
        }

        // Player collision
        if (collides(player, enemy)) {
            // Stomp from above
            if (player.vy > 0 && player.y + player.height < enemy.y + enemy.height / 2 + 10) {
                enemy.alive = false;
                player.vy = -10;
                score += 200;
                createParticles(enemy.x + 16, enemy.y + 16, '#8b4513', 12);
            } else {
                // Hit by enemy
                gameOver = true;
            }
        }
    }

    // Fall off screen
    if (player.y > 600) {
        gameOver = true;
    }

    // Keep player in bounds
    if (player.x < 0) player.x = 0;

    // Camera follow
    const targetCameraX = player.x - 300;
    cameraX += (targetCameraX - cameraX) * 0.1;
    if (cameraX < 0) cameraX = 0;

    // Update particles
    particles = particles.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3;
        p.life--;
        return p.life > 0;
    });

    // Update score display
    scoreDisplay.textContent = `SCORE: ${score}`;
}

// Draw functions
function drawPlayer() {
    ctx.save();
    ctx.translate(player.x - cameraX + player.width / 2, player.y);
    ctx.scale(player.direction, 1);

    // Body
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(-player.width / 2, 8, player.width, 24);

    // Head
    ctx.fillStyle = '#fdbf60';
    ctx.fillRect(-12, 0, 24, 16);

    // Hat
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(-14, -4, 28, 8);
    ctx.fillRect(-8, -10, 16, 8);

    // Eyes
    ctx.fillStyle = '#000';
    ctx.fillRect(2, 4, 4, 4);

    // Mustache
    ctx.fillStyle = '#5a3825';
    ctx.fillRect(-2, 10, 12, 4);

    // Legs
    ctx.fillStyle = '#3498db';
    const legOffset = Math.sin(player.frame * Math.PI / 2) * 4;
    ctx.fillRect(-10, 32, 8, 8 + legOffset);
    ctx.fillRect(2, 32, 8, 8 - legOffset);

    ctx.restore();
}

function drawPlatform(platform) {
    const x = platform.x - cameraX;

    if (platform.type === 'ground') {
        // Ground
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(x, platform.y, platform.width, platform.height);
        ctx.fillStyle = '#228b22';
        ctx.fillRect(x, platform.y, platform.width, 8);
    } else if (platform.type === 'brick') {
        // Brick platform
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(x, platform.y, platform.width, platform.height);
        ctx.strokeStyle = '#922b21';
        ctx.lineWidth = 2;
        for (let bx = x; bx < x + platform.width; bx += 25) {
            ctx.strokeRect(bx, platform.y, 25, platform.height);
        }
    } else if (platform.type === 'question') {
        // Question block
        ctx.fillStyle = platform.hit ? '#8b7355' : '#f39c12';
        ctx.fillRect(x, platform.y, platform.width, platform.height);
        ctx.strokeStyle = platform.hit ? '#5a4a3a' : '#d68910';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, platform.y, platform.width, platform.height);

        if (!platform.hit) {
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 20px Arial';
            ctx.fillText('?', x + 12, platform.y + 28);
        }
    }
}

function drawCoin(coin) {
    if (coin.collected) return;

    const x = coin.x - cameraX;
    const wobble = Math.sin(Date.now() / 200 + coin.x) * 2;

    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.ellipse(x + 10, coin.y + 10 + wobble, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawEnemy(enemy) {
    if (!enemy.alive) return;

    const x = enemy.x - cameraX;
    const squish = Math.sin(Date.now() / 150) * 2;

    // Body
    ctx.fillStyle = '#8b4513';
    ctx.beginPath();
    ctx.ellipse(x + 16, enemy.y + 20 + squish, 16, 14 - squish, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x + 10, enemy.y + 14, 5, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 22, enemy.y + 14, 5, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupils
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x + 11, enemy.y + 15, 2, 0, Math.PI * 2);
    ctx.arc(x + 23, enemy.y + 15, 2, 0, Math.PI * 2);
    ctx.fill();

    // Feet
    ctx.fillStyle = '#5a3825';
    ctx.fillRect(x + 4, enemy.y + 28, 10, 6);
    ctx.fillRect(x + 18, enemy.y + 28, 10, 6);
}

function drawParticles() {
    for (let p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 30;
        ctx.fillRect(p.x - cameraX, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
}

function drawBackground() {
    // Sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87ceeb');
    gradient.addColorStop(1, '#e0f6ff');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    const cloudPositions = [100, 350, 600, 900, 1200, 1500];
    for (let cx of cloudPositions) {
        const x = cx - cameraX * 0.3;
        if (x > -100 && x < canvas.width + 100) {
            ctx.beginPath();
            ctx.ellipse(x, 80, 40, 25, 0, 0, Math.PI * 2);
            ctx.ellipse(x + 35, 85, 30, 20, 0, 0, Math.PI * 2);
            ctx.ellipse(x - 30, 85, 25, 18, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Hills
    ctx.fillStyle = '#90EE90';
    for (let hx of [0, 400, 800, 1300, 1700]) {
        const x = hx - cameraX * 0.5;
        ctx.beginPath();
        ctx.ellipse(x, 460, 150, 80, 0, Math.PI, 0);
        ctx.fill();
    }
}

function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 20);

    ctx.fillStyle = '#fff';
    ctx.font = '24px Arial';
    ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 30);
    ctx.fillText('Press R to Restart', canvas.width / 2, canvas.height / 2 + 70);
    ctx.textAlign = 'left';
}

// Main game loop
function gameLoop() {
    update();

    // Draw everything
    drawBackground();

    for (let platform of platforms) {
        drawPlatform(platform);
    }

    for (let coin of coins) {
        drawCoin(coin);
    }

    for (let enemy of enemies) {
        drawEnemy(enemy);
    }

    drawPlayer();
    drawParticles();

    if (gameOver) {
        drawGameOver();
    }

    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();
