// ============================================
// SUPER JUMP ADVENTURE - EPIC EDITION
// ============================================

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

// ============================================
// AUDIO SYSTEM (Web Audio API)
// ============================================
const AudioSystem = {
    ctx: null,
    initialized: false,

    init() {
        if (this.initialized) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.initialized = true;
    },

    // Generate retro sound effects
    play(type) {
        if (!this.initialized) this.init();
        const ctx = this.ctx;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        const now = ctx.currentTime;

        switch(type) {
            case 'jump':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(300, now);
                oscillator.frequency.exponentialRampToValueAtTime(600, now + 0.1);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                oscillator.start(now);
                oscillator.stop(now + 0.1);
                break;

            case 'coin':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(988, now);
                oscillator.frequency.setValueAtTime(1319, now + 0.05);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
                oscillator.start(now);
                oscillator.stop(now + 0.15);
                break;

            case 'powerup':
                oscillator.type = 'square';
                for (let i = 0; i < 8; i++) {
                    oscillator.frequency.setValueAtTime(200 + i * 100, now + i * 0.05);
                }
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
                oscillator.start(now);
                oscillator.stop(now + 0.4);
                break;

            case 'stomp':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(400, now);
                oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.1);
                gainNode.gain.setValueAtTime(0.4, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
                oscillator.start(now);
                oscillator.stop(now + 0.15);
                break;

            case 'fireball':
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(800, now);
                oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.1);
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                oscillator.start(now);
                oscillator.stop(now + 0.1);
                break;

            case 'explosion':
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(100, now);
                oscillator.frequency.exponentialRampToValueAtTime(20, now + 0.3);
                gainNode.gain.setValueAtTime(0.5, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                oscillator.start(now);
                oscillator.stop(now + 0.3);
                break;

            case 'hurt':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(200, now);
                oscillator.frequency.setValueAtTime(150, now + 0.1);
                oscillator.frequency.setValueAtTime(100, now + 0.2);
                gainNode.gain.setValueAtTime(0.4, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                oscillator.start(now);
                oscillator.stop(now + 0.3);
                break;

            case 'victory':
                oscillator.type = 'square';
                const notes = [523, 659, 784, 1047, 784, 1047];
                notes.forEach((freq, i) => {
                    oscillator.frequency.setValueAtTime(freq, now + i * 0.15);
                });
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.setValueAtTime(0.3, now + 0.8);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1);
                oscillator.start(now);
                oscillator.stop(now + 1);
                break;

            case 'boss':
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(80, now);
                oscillator.frequency.setValueAtTime(60, now + 0.2);
                gainNode.gain.setValueAtTime(0.4, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
                oscillator.start(now);
                oscillator.stop(now + 0.4);
                break;

            case 'warp':
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(200, now);
                oscillator.frequency.exponentialRampToValueAtTime(2000, now + 0.3);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                oscillator.start(now);
                oscillator.stop(now + 0.3);
                break;
        }
    },

    // Background music using oscillators
    playBGM() {
        if (!this.initialized) this.init();
        // Simple looping melody would go here
    }
};

// ============================================
// SCREEN EFFECTS
// ============================================
const ScreenFX = {
    shake: 0,
    shakeIntensity: 0,
    flash: 0,
    flashColor: '#fff',
    slowmo: 1,
    slowmoTimer: 0,

    addShake(intensity, duration) {
        this.shake = duration;
        this.shakeIntensity = intensity;
    },

    addFlash(color, duration) {
        this.flash = duration;
        this.flashColor = color;
    },

    addSlowmo(factor, duration) {
        this.slowmo = factor;
        this.slowmoTimer = duration;
    },

    update() {
        if (this.shake > 0) this.shake--;
        if (this.flash > 0) this.flash--;
        if (this.slowmoTimer > 0) {
            this.slowmoTimer--;
            if (this.slowmoTimer <= 0) this.slowmo = 1;
        }
    },

    apply() {
        if (this.shake > 0) {
            const dx = (Math.random() - 0.5) * this.shakeIntensity;
            const dy = (Math.random() - 0.5) * this.shakeIntensity;
            ctx.translate(dx, dy);
        }
    },

    drawFlash() {
        if (this.flash > 0) {
            ctx.fillStyle = this.flashColor;
            ctx.globalAlpha = this.flash / 20;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalAlpha = 1;
        }
    }
};

// ============================================
// GAME STATE
// ============================================
let score = 0;
let gameOver = false;
let victory = false;
let victoryTimer = 0;
let cameraX = 0;
let bossDefeated = false;
let warpTransition = 0;
let currentArea = 'overworld'; // 'overworld', 'underground', 'boss'

// ============================================
// PLAYER
// ============================================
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
    frameTimer: 0,

    // Power-up states
    state: 'small', // 'small', 'big', 'fire'
    invincible: false,
    invincibleTimer: 0,
    starPower: false,
    starTimer: 0,
    hurtTimer: 0,

    // Size based on state
    get currentHeight() {
        return this.state === 'small' ? 40 : 64;
    }
};

// Fireballs
let fireballs = [];

// ============================================
// PHYSICS
// ============================================
const gravity = 0.6;
const friction = 0.85;

// ============================================
// INPUT
// ============================================
const keys = {};
let fireballCooldown = 0;

// ============================================
// LEVEL DATA
// ============================================

// Platforms
const platforms = [
    // === OVERWORLD SECTION ===
    // Ground
    { x: 0, y: 460, width: 600, height: 40, type: 'ground' },
    { x: 700, y: 460, width: 500, height: 40, type: 'ground' },
    { x: 1300, y: 460, width: 600, height: 40, type: 'ground' },
    { x: 2000, y: 460, width: 800, height: 40, type: 'ground' },

    // Floating platforms
    { x: 250, y: 350, width: 100, height: 20, type: 'brick' },
    { x: 400, y: 280, width: 100, height: 20, type: 'brick' },
    { x: 550, y: 350, width: 100, height: 20, type: 'brick' },
    { x: 800, y: 320, width: 120, height: 20, type: 'brick' },
    { x: 1000, y: 250, width: 100, height: 20, type: 'brick' },
    { x: 1150, y: 350, width: 150, height: 20, type: 'brick' },
    { x: 1400, y: 280, width: 100, height: 20, type: 'brick' },
    { x: 1600, y: 350, width: 200, height: 20, type: 'brick' },
    { x: 1900, y: 280, width: 100, height: 20, type: 'brick' },

    // Question blocks
    { x: 300, y: 220, width: 40, height: 40, type: 'question', hit: false, contains: 'coin' },
    { x: 500, y: 180, width: 40, height: 40, type: 'question', hit: false, contains: 'mushroom' },
    { x: 900, y: 200, width: 40, height: 40, type: 'question', hit: false, contains: 'coin' },
    { x: 1100, y: 150, width: 40, height: 40, type: 'question', hit: false, contains: 'fire' },
    { x: 1500, y: 180, width: 40, height: 40, type: 'question', hit: false, contains: 'star' },
    { x: 1800, y: 200, width: 40, height: 40, type: 'question', hit: false, contains: 'coin' },

    // === BOSS AREA ===
    { x: 2900, y: 460, width: 600, height: 40, type: 'ground' },
    { x: 3000, y: 350, width: 80, height: 20, type: 'brick' },
    { x: 3200, y: 280, width: 80, height: 20, type: 'brick' },
    { x: 3400, y: 350, width: 80, height: 20, type: 'brick' },
];

// Moving platforms
const movingPlatforms = [
    { x: 620, y: 380, width: 80, height: 20, startX: 620, endX: 680, speed: 1, direction: 1 },
    { x: 1200, y: 200, width: 100, height: 20, startX: 1200, endX: 1350, speed: 1.5, direction: 1 },
    { x: 2100, y: 350, width: 80, height: 20, startX: 2100, endX: 2300, speed: 2, direction: 1 },
    { x: 2500, y: 280, width: 100, height: 20, startX: 2500, endX: 2750, speed: 1.5, direction: 1 },
];

// Pipes
const pipes = [
    { x: 1700, y: 400, width: 60, height: 60, warpTo: { x: 2050, y: 400 }, color: '#2ecc71' },
    { x: 2700, y: 400, width: 60, height: 60, warpTo: null, color: '#2ecc71' }, // Decoration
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
    { x: 1920, y: 250, collected: false },
    { x: 2150, y: 320, collected: false },
    { x: 2200, y: 320, collected: false },
    { x: 2250, y: 320, collected: false },
    { x: 2550, y: 250, collected: false },
    { x: 2600, y: 250, collected: false },
];

// Power-ups (spawned from ? blocks)
let powerUps = [];

// Enemies
let enemies = [
    { x: 450, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'goomba' },
    { x: 750, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'goomba' },
    { x: 1100, y: 428, width: 32, height: 32, vx: 1, alive: true, type: 'goomba' },
    { x: 1350, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'goomba' },
    { x: 1850, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'goomba' },
    { x: 2200, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'koopa' },
    { x: 2400, y: 428, width: 32, height: 32, vx: 1, alive: true, type: 'goomba' },
    { x: 2600, y: 428, width: 32, height: 32, vx: -1, alive: true, type: 'koopa' },
];

// BOSS
const boss = {
    x: 3300,
    y: 360,
    width: 80,
    height: 100,
    vx: -2,
    health: 5,
    maxHealth: 5,
    alive: true,
    phase: 1,
    attackTimer: 0,
    jumpTimer: 0,
    direction: -1,
    hurtTimer: 0,
    fireballs: []
};

// Goal
const goal = {
    x: 3500,
    y: 260,
    poleHeight: 200,
    reached: false,
    playerY: 0,
    sliding: false
};

// Particles
let particles = [];

// Text popups
let textPopups = [];

// ============================================
// EVENT LISTENERS
// ============================================
document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'Space' || e.code === 'ArrowUp') e.preventDefault();
    if (e.code === 'KeyR') restartGame();

    // Initialize audio on first input
    if (!AudioSystem.initialized) {
        AudioSystem.init();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

// ============================================
// HELPER FUNCTIONS
// ============================================
function collides(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function createParticles(x, y, color, count, spread = 8) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * spread,
            vy: (Math.random() - 0.5) * spread - 2,
            life: 30 + Math.random() * 20,
            color,
            size: Math.random() * 4 + 2
        });
    }
}

function createTextPopup(x, y, text, color = '#fff') {
    textPopups.push({ x, y, text, color, life: 60, vy: -2 });
}

function spawnPowerUp(x, y, type) {
    powerUps.push({
        x, y: y - 40,
        width: 32,
        height: 32,
        vy: -3,
        type,
        active: false,
        vx: 0
    });
}

// ============================================
// RESTART
// ============================================
function restartGame() {
    player.x = 100;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;
    player.onGround = false;
    player.state = 'small';
    player.invincible = false;
    player.invincibleTimer = 0;
    player.starPower = false;
    player.starTimer = 0;
    player.hurtTimer = 0;
    player.height = 40;

    score = 0;
    gameOver = false;
    victory = false;
    victoryTimer = 0;
    cameraX = 0;
    bossDefeated = false;
    warpTransition = 0;
    currentArea = 'overworld';
    fireballs = [];
    powerUps = [];
    fireballCooldown = 0;

    coins.forEach(c => c.collected = false);
    enemies.forEach((e, i) => {
        e.alive = true;
        e.x = [450, 750, 1100, 1350, 1850, 2200, 2400, 2600][i];
    });

    platforms.forEach(p => {
        if (p.type === 'question') p.hit = false;
    });

    boss.x = 3300;
    boss.health = 5;
    boss.alive = true;
    boss.phase = 1;
    boss.fireballs = [];
    boss.hurtTimer = 0;

    goal.reached = false;
    goal.sliding = false;

    particles = [];
    textPopups = [];
}

// ============================================
// UPDATE
// ============================================
function update() {
    // Victory sequence
    if (victory) {
        victoryTimer++;
        if (goal.sliding) {
            goal.playerY += 3;
            if (goal.playerY >= goal.poleHeight - 50) {
                goal.sliding = false;
            }
        }
        return;
    }

    if (gameOver) return;

    // Warp transition
    if (warpTransition > 0) {
        warpTransition--;
        if (warpTransition === 30) {
            // Teleport player
            const pipe = pipes.find(p => p.warpTo);
            if (pipe && pipe.warpTo) {
                player.x = pipe.warpTo.x;
                player.y = pipe.warpTo.y;
                cameraX = player.x - 300;
            }
        }
        return;
    }

    ScreenFX.update();

    // Cooldowns
    if (fireballCooldown > 0) fireballCooldown--;

    // Player power-up timers
    if (player.invincibleTimer > 0) {
        player.invincibleTimer--;
        if (player.invincibleTimer <= 0) player.invincible = false;
    }
    if (player.starTimer > 0) {
        player.starTimer--;
        if (player.starTimer <= 0) player.starPower = false;
    }
    if (player.hurtTimer > 0) player.hurtTimer--;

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
        AudioSystem.play('jump');
    }

    // Shoot fireball
    if ((keys['KeyX'] || keys['ShiftLeft']) && player.state === 'fire' && fireballCooldown <= 0) {
        fireballs.push({
            x: player.x + (player.direction > 0 ? player.width : 0),
            y: player.y + 20,
            vx: player.direction * 8,
            vy: 0,
            bounces: 0
        });
        fireballCooldown = 15;
        AudioSystem.play('fireball');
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

    // Update player hitbox height
    player.height = player.currentHeight;

    // Platform collision
    player.onGround = false;
    const allPlatforms = [...platforms, ...movingPlatforms];

    for (let platform of allPlatforms) {
        if (collides(player, platform)) {
            // From top
            if (player.vy > 0 && player.y + player.height - player.vy <= platform.y + 5) {
                player.y = platform.y - player.height;
                player.vy = 0;
                player.onGround = true;

                // Move with moving platform
                if (platform.speed) {
                    player.x += platform.direction * platform.speed;
                }
            }
            // From bottom
            else if (player.vy < 0 && player.y - player.vy >= platform.y + platform.height - 5) {
                player.y = platform.y + platform.height;
                player.vy = 0;

                // Hit question block
                if (platform.type === 'question' && !platform.hit) {
                    platform.hit = true;
                    if (platform.contains === 'coin') {
                        score += 100;
                        createParticles(platform.x + 20, platform.y, '#ffd700', 10);
                        createTextPopup(platform.x + 20, platform.y - 20, '+100');
                    } else {
                        spawnPowerUp(platform.x + 4, platform.y, platform.contains);
                    }
                    AudioSystem.play('coin');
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

    // Moving platforms update
    for (let mp of movingPlatforms) {
        mp.x += mp.direction * mp.speed;
        if (mp.x <= mp.startX || mp.x >= mp.endX) {
            mp.direction *= -1;
        }
    }

    // Pipe collision / warp
    for (let pipe of pipes) {
        if (pipe.warpTo && collides(player, pipe)) {
            if (keys['ArrowDown'] || keys['KeyS']) {
                warpTransition = 60;
                AudioSystem.play('warp');
            }
        }
    }

    // Power-up update
    for (let pu of powerUps) {
        if (!pu.active) {
            pu.y += pu.vy;
            pu.vy += 0.2;
            if (pu.vy >= 0) {
                pu.active = true;
                pu.vx = 1;
            }
        } else {
            pu.x += pu.vx;
            pu.vy += gravity;
            pu.y += pu.vy;

            // Platform collision for power-ups
            for (let platform of platforms) {
                if (collides(pu, platform)) {
                    if (pu.vy > 0) {
                        pu.y = platform.y - pu.height;
                        pu.vy = 0;
                    }
                    if (pu.vx !== 0 && (pu.x <= platform.x || pu.x + pu.width >= platform.x + platform.width)) {
                        pu.vx *= -1;
                    }
                }
            }
        }

        // Player collects power-up
        if (collides(player, pu)) {
            if (pu.type === 'mushroom' && player.state === 'small') {
                player.state = 'big';
                player.y -= 24;
                createTextPopup(player.x, player.y - 30, 'SUPER!', '#ff6b6b');
            } else if (pu.type === 'fire') {
                player.state = 'fire';
                if (player.state === 'small') player.y -= 24;
                createTextPopup(player.x, player.y - 30, 'FIRE!', '#ff9f43');
            } else if (pu.type === 'star') {
                player.starPower = true;
                player.starTimer = 600; // 10 seconds
                createTextPopup(player.x, player.y - 30, 'STAR!', '#ffd700');
            }
            pu.collected = true;
            score += 1000;
            AudioSystem.play('powerup');
            ScreenFX.addFlash('#fff', 10);
        }
    }
    powerUps = powerUps.filter(pu => !pu.collected && pu.y < 600);

    // Coin collection
    for (let coin of coins) {
        if (!coin.collected) {
            const coinBox = { x: coin.x, y: coin.y, width: 20, height: 20 };
            if (collides(player, coinBox)) {
                coin.collected = true;
                score += 50;
                createParticles(coin.x + 10, coin.y + 10, '#ffd700', 8);
                createTextPopup(coin.x, coin.y - 10, '+50');
                AudioSystem.play('coin');
            }
        }
    }

    // Fireball update
    for (let fb of fireballs) {
        fb.x += fb.vx;
        fb.vy += gravity * 0.5;
        fb.y += fb.vy;

        // Bounce on ground
        for (let platform of platforms) {
            if (fb.y + 10 > platform.y && fb.y < platform.y + platform.height &&
                fb.x > platform.x && fb.x < platform.x + platform.width) {
                fb.y = platform.y - 10;
                fb.vy = -8;
                fb.bounces++;
            }
        }

        // Hit enemy
        for (let enemy of enemies) {
            if (enemy.alive && collides({ x: fb.x - 5, y: fb.y - 5, width: 10, height: 10 }, enemy)) {
                enemy.alive = false;
                fb.hit = true;
                score += 200;
                createParticles(enemy.x + 16, enemy.y + 16, '#ff6b6b', 15);
                createTextPopup(enemy.x, enemy.y - 20, '+200');
                AudioSystem.play('stomp');
            }
        }

        // Hit boss
        if (boss.alive && collides({ x: fb.x - 5, y: fb.y - 5, width: 10, height: 10 }, boss)) {
            if (boss.hurtTimer <= 0) {
                boss.health--;
                boss.hurtTimer = 30;
                fb.hit = true;
                createParticles(boss.x + 40, boss.y + 50, '#ff6b6b', 20);
                ScreenFX.addShake(8, 10);
                AudioSystem.play('explosion');

                if (boss.health <= 0) {
                    boss.alive = false;
                    bossDefeated = true;
                    score += 5000;
                    createParticles(boss.x + 40, boss.y + 50, '#ffd700', 50, 15);
                    createTextPopup(boss.x + 40, boss.y, '+5000', '#ffd700');
                    ScreenFX.addFlash('#ffd700', 20);
                    ScreenFX.addSlowmo(0.3, 60);
                }
            }
        }
    }
    fireballs = fireballs.filter(fb => !fb.hit && fb.bounces < 4 && fb.x > cameraX - 50 && fb.x < cameraX + 900);

    // Enemy update
    for (let enemy of enemies) {
        if (!enemy.alive) continue;

        enemy.x += enemy.vx;

        // Simple ground check
        for (let platform of platforms) {
            if (platform.type === 'ground' || platform.type === 'brick') {
                if (enemy.x + enemy.width > platform.x && enemy.x < platform.x + platform.width) {
                    if (enemy.y + enemy.height >= platform.y) {
                        enemy.y = platform.y - enemy.height;
                    }
                }
            }
        }

        // Turn at edges
        let onEdge = true;
        for (let platform of platforms) {
            if (platform.type === 'ground') {
                if (enemy.x + enemy.width > platform.x && enemy.x < platform.x + platform.width) {
                    onEdge = false;
                }
            }
        }
        if (onEdge || enemy.x < 50 || enemy.x > 3500) {
            enemy.vx *= -1;
        }

        // Player collision
        if (collides(player, enemy)) {
            if (player.starPower) {
                // Star power kills enemies
                enemy.alive = false;
                score += 200;
                createParticles(enemy.x + 16, enemy.y + 16, '#ffd700', 15);
                AudioSystem.play('stomp');
            } else if (player.vy > 0 && player.y + player.height < enemy.y + enemy.height / 2 + 10) {
                // Stomp
                enemy.alive = false;
                player.vy = -10;
                score += 200;
                createParticles(enemy.x + 16, enemy.y + 16, '#8b4513', 12);
                createTextPopup(enemy.x, enemy.y - 20, '+200');
                AudioSystem.play('stomp');
            } else if (!player.invincible && player.hurtTimer <= 0) {
                // Get hurt
                if (player.state !== 'small') {
                    player.state = 'small';
                    player.invincible = true;
                    player.invincibleTimer = 120;
                    player.hurtTimer = 60;
                    ScreenFX.addShake(5, 15);
                    AudioSystem.play('hurt');
                } else {
                    gameOver = true;
                    ScreenFX.addShake(10, 30);
                    AudioSystem.play('hurt');
                }
            }
        }
    }

    // BOSS UPDATE
    if (boss.alive && player.x > 2800) {
        if (boss.hurtTimer > 0) boss.hurtTimer--;

        // Movement
        boss.x += boss.vx;
        if (boss.x < 3000 || boss.x > 3400) {
            boss.vx *= -1;
            boss.direction = boss.vx > 0 ? 1 : -1;
        }

        // Jump attack
        boss.jumpTimer++;
        if (boss.jumpTimer > 120) {
            boss.jumpTimer = 0;
            // Spawn boss fireball
            boss.fireballs.push({
                x: boss.x + (boss.direction > 0 ? boss.width : 0),
                y: boss.y + 40,
                vx: boss.direction * 5,
                vy: 0
            });
            AudioSystem.play('boss');
        }

        // Phase 2: faster and more fireballs
        if (boss.health <= 2 && boss.phase === 1) {
            boss.phase = 2;
            boss.vx *= 1.5;
        }

        // Boss fireballs
        for (let bf of boss.fireballs) {
            bf.x += bf.vx;
            bf.y += Math.sin(bf.x / 30) * 2;

            if (collides(player, { x: bf.x - 10, y: bf.y - 10, width: 20, height: 20 })) {
                if (!player.invincible && player.hurtTimer <= 0) {
                    if (player.state !== 'small') {
                        player.state = 'small';
                        player.invincible = true;
                        player.invincibleTimer = 120;
                        player.hurtTimer = 60;
                        ScreenFX.addShake(5, 15);
                        AudioSystem.play('hurt');
                    } else if (!player.starPower) {
                        gameOver = true;
                        AudioSystem.play('hurt');
                    }
                }
                bf.hit = true;
            }
        }
        boss.fireballs = boss.fireballs.filter(bf => !bf.hit && bf.x > 2800 && bf.x < 3600);

        // Player stomp boss
        if (collides(player, boss)) {
            if (player.starPower) {
                boss.health = 0;
                boss.alive = false;
                bossDefeated = true;
                score += 5000;
                createParticles(boss.x + 40, boss.y + 50, '#ffd700', 50, 15);
                ScreenFX.addFlash('#ffd700', 20);
            } else if (player.vy > 0 && player.y + player.height < boss.y + 30) {
                if (boss.hurtTimer <= 0) {
                    boss.health--;
                    boss.hurtTimer = 60;
                    player.vy = -14;
                    createParticles(boss.x + 40, boss.y, '#ff6b6b', 15);
                    ScreenFX.addShake(8, 10);
                    AudioSystem.play('stomp');

                    if (boss.health <= 0) {
                        boss.alive = false;
                        bossDefeated = true;
                        score += 5000;
                        createParticles(boss.x + 40, boss.y + 50, '#ffd700', 50, 15);
                        createTextPopup(boss.x + 40, boss.y, '+5000', '#ffd700');
                        ScreenFX.addFlash('#ffd700', 20);
                        ScreenFX.addSlowmo(0.3, 60);
                    }
                }
            } else if (!player.invincible && player.hurtTimer <= 0) {
                if (player.state !== 'small') {
                    player.state = 'small';
                    player.invincible = true;
                    player.invincibleTimer = 120;
                    player.hurtTimer = 60;
                    ScreenFX.addShake(5, 15);
                    AudioSystem.play('hurt');
                } else {
                    gameOver = true;
                }
            }
        }
    }

    // GOAL CHECK
    if (bossDefeated && !goal.reached) {
        const goalPole = { x: goal.x, y: goal.y, width: 10, height: goal.poleHeight };
        if (collides(player, goalPole)) {
            goal.reached = true;
            goal.sliding = true;
            goal.playerY = player.y - goal.y;
            victory = true;
            victoryTimer = 0;
            score += 3000;
            AudioSystem.play('victory');
            ScreenFX.addFlash('#ffd700', 15);
        }
    }

    // Fall check
    if (player.y > 600) {
        gameOver = true;
        AudioSystem.play('hurt');
    }

    // Bounds
    if (player.x < 0) player.x = 0;

    // Camera
    const targetCameraX = player.x - 300;
    cameraX += (targetCameraX - cameraX) * 0.1;
    if (cameraX < 0) cameraX = 0;

    // Particles
    particles = particles.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3;
        p.life--;
        return p.life > 0;
    });

    // Text popups
    textPopups = textPopups.filter(t => {
        t.y += t.vy;
        t.life--;
        return t.life > 0;
    });

    // Score display
    let stateText = '';
    if (player.starPower) stateText = ' ★ STAR POWER ★';
    else if (player.state === 'fire') stateText = ' 🔥 FIRE';
    else if (player.state === 'big') stateText = ' SUPER';
    scoreDisplay.textContent = `SCORE: ${score}${stateText}`;
}

// ============================================
// DRAW FUNCTIONS
// ============================================
function drawBackground() {
    // Sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);

    if (player.x > 2800) {
        // Boss area - darker
        gradient.addColorStop(0, '#2c1810');
        gradient.addColorStop(1, '#4a2c20');
    } else {
        gradient.addColorStop(0, '#87ceeb');
        gradient.addColorStop(1, '#e0f6ff');
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Clouds (only in normal area)
    if (player.x < 2800) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        const cloudPositions = [100, 350, 600, 900, 1200, 1500, 1800, 2100, 2400];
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
        for (let hx of [0, 400, 800, 1300, 1700, 2100, 2500]) {
            const x = hx - cameraX * 0.5;
            ctx.beginPath();
            ctx.ellipse(x, 460, 150, 80, 0, Math.PI, 0);
            ctx.fill();
        }
    }
}

function drawPlayer() {
    // Invincibility flash
    if (player.invincible && Math.floor(Date.now() / 50) % 2 === 0) return;

    ctx.save();
    ctx.translate(player.x - cameraX + player.width / 2, player.y);
    ctx.scale(player.direction, 1);

    const isBig = player.state !== 'small';
    const scale = isBig ? 1.6 : 1;

    // Star power rainbow effect
    if (player.starPower) {
        const hue = (Date.now() / 10) % 360;
        ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
        ctx.shadowBlur = 20;
    }

    // Body
    ctx.fillStyle = player.state === 'fire' ? '#fff' : '#e74c3c';
    ctx.fillRect(-player.width / 2, 8 * scale, player.width, 24 * scale);

    // Head
    ctx.fillStyle = '#fdbf60';
    ctx.fillRect(-12 * scale, 0, 24 * scale, 16 * scale);

    // Hat
    ctx.fillStyle = player.state === 'fire' ? '#e74c3c' : '#e74c3c';
    ctx.fillRect(-14 * scale, -4 * scale, 28 * scale, 8 * scale);
    ctx.fillRect(-8 * scale, -10 * scale, 16 * scale, 8 * scale);

    // Eyes
    ctx.fillStyle = '#000';
    ctx.fillRect(2 * scale, 4 * scale, 4 * scale, 4 * scale);

    // Mustache
    ctx.fillStyle = '#5a3825';
    ctx.fillRect(-2 * scale, 10 * scale, 12 * scale, 4 * scale);

    // Fire flower indicator
    if (player.state === 'fire') {
        ctx.fillStyle = '#ff9f43';
        ctx.beginPath();
        ctx.arc(8 * scale, -5 * scale, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    // Legs
    ctx.fillStyle = player.state === 'fire' ? '#e74c3c' : '#3498db';
    const legOffset = player.onGround ? Math.sin(player.frame * Math.PI / 2) * 4 : 2;
    ctx.fillRect(-10 * scale, 32 * scale, 8 * scale, (8 + legOffset) * scale);
    ctx.fillRect(2 * scale, 32 * scale, 8 * scale, (8 - legOffset) * scale);

    ctx.restore();
}

function drawPlatform(platform) {
    const x = platform.x - cameraX;
    if (x < -200 || x > canvas.width + 100) return;

    if (platform.type === 'ground') {
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(x, platform.y, platform.width, platform.height);
        ctx.fillStyle = '#228b22';
        ctx.fillRect(x, platform.y, platform.width, 8);
    } else if (platform.type === 'brick') {
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(x, platform.y, platform.width, platform.height);
        ctx.strokeStyle = '#922b21';
        ctx.lineWidth = 2;
        for (let bx = x; bx < x + platform.width; bx += 25) {
            ctx.strokeRect(bx, platform.y, 25, platform.height);
        }
    } else if (platform.type === 'question') {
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

function drawMovingPlatform(platform) {
    const x = platform.x - cameraX;
    if (x < -200 || x > canvas.width + 100) return;

    // Glowing platform
    ctx.fillStyle = '#9b59b6';
    ctx.fillRect(x, platform.y, platform.width, platform.height);
    ctx.strokeStyle = '#8e44ad';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, platform.y, platform.width, platform.height);

    // Glow effect
    ctx.shadowColor = '#9b59b6';
    ctx.shadowBlur = 10;
    ctx.fillRect(x, platform.y, platform.width, platform.height);
    ctx.shadowBlur = 0;
}

function drawPipe(pipe) {
    const x = pipe.x - cameraX;
    if (x < -100 || x > canvas.width + 100) return;

    // Pipe body
    ctx.fillStyle = pipe.color;
    ctx.fillRect(x, pipe.y, pipe.width, pipe.height);

    // Pipe rim
    ctx.fillStyle = '#27ae60';
    ctx.fillRect(x - 5, pipe.y, pipe.width + 10, 20);

    // Highlight
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(x + 5, pipe.y + 5, 10, pipe.height - 10);

    // Down arrow if warpable
    if (pipe.warpTo) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 20px Arial';
        ctx.fillText('▼', x + 18, pipe.y + 45);
    }
}

function drawCoin(coin) {
    if (coin.collected) return;

    const x = coin.x - cameraX;
    if (x < -50 || x > canvas.width + 50) return;

    const wobble = Math.sin(Date.now() / 200 + coin.x) * 2;

    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.ellipse(x + 10, coin.y + 10 + wobble, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawPowerUp(pu) {
    const x = pu.x - cameraX;

    if (pu.type === 'mushroom') {
        // Red mushroom
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.ellipse(x + 16, pu.y + 10, 16, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(x + 10, pu.y + 8, 4, 0, Math.PI * 2);
        ctx.arc(x + 22, pu.y + 8, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f5deb3';
        ctx.fillRect(x + 8, pu.y + 18, 16, 12);
    } else if (pu.type === 'fire') {
        // Fire flower
        ctx.fillStyle = '#ff9f43';
        ctx.beginPath();
        ctx.arc(x + 16, pu.y + 12, 10, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2 + Date.now() / 500;
            ctx.fillStyle = i % 2 === 0 ? '#e74c3c' : '#f39c12';
            ctx.beginPath();
            ctx.arc(x + 16 + Math.cos(angle) * 12, pu.y + 12 + Math.sin(angle) * 12, 5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(x + 14, pu.y + 20, 4, 12);
    } else if (pu.type === 'star') {
        // Star
        const pulse = Math.sin(Date.now() / 100) * 3;
        ctx.fillStyle = `hsl(${(Date.now() / 10) % 360}, 100%, 50%)`;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
            const r = i % 2 === 0 ? 14 + pulse : 7;
            ctx.lineTo(x + 16 + Math.cos(angle) * r, pu.y + 16 + Math.sin(angle) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x + 12, pu.y + 14, 2, 0, Math.PI * 2);
        ctx.arc(x + 20, pu.y + 14, 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawEnemy(enemy) {
    if (!enemy.alive) return;

    const x = enemy.x - cameraX;
    if (x < -50 || x > canvas.width + 50) return;

    const squish = Math.sin(Date.now() / 150) * 2;

    if (enemy.type === 'goomba') {
        ctx.fillStyle = '#8b4513';
        ctx.beginPath();
        ctx.ellipse(x + 16, enemy.y + 20 + squish, 16, 14 - squish, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.ellipse(x + 10, enemy.y + 14, 5, 6, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 22, enemy.y + 14, 5, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x + 11, enemy.y + 15, 2, 0, Math.PI * 2);
        ctx.arc(x + 23, enemy.y + 15, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5a3825';
        ctx.fillRect(x + 4, enemy.y + 28, 10, 6);
        ctx.fillRect(x + 18, enemy.y + 28, 10, 6);
    } else if (enemy.type === 'koopa') {
        // Green shell koopa
        ctx.fillStyle = '#27ae60';
        ctx.beginPath();
        ctx.ellipse(x + 16, enemy.y + 18, 14, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f5deb3';
        ctx.beginPath();
        ctx.ellipse(x + 16, enemy.y + 6, 8, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(x + 14, enemy.y + 5, 2, 0, Math.PI * 2);
        ctx.arc(x + 20, enemy.y + 5, 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawBoss() {
    if (!boss.alive) return;

    const x = boss.x - cameraX;

    // Hurt flash
    if (boss.hurtTimer > 0 && Math.floor(boss.hurtTimer / 3) % 2 === 0) {
        ctx.globalAlpha = 0.5;
    }

    // Body
    ctx.fillStyle = '#2ecc71';
    ctx.beginPath();
    ctx.ellipse(x + 40, boss.y + 60, 35, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Shell
    ctx.fillStyle = '#27ae60';
    ctx.beginPath();
    ctx.ellipse(x + 40, boss.y + 70, 38, 35, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#1e8449';
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(x + 20 + i * 15, boss.y + 75, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    // Head
    ctx.fillStyle = '#f39c12';
    ctx.beginPath();
    ctx.ellipse(x + 40, boss.y + 20, 25, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Horns
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.moveTo(x + 20, boss.y + 10);
    ctx.lineTo(x + 10, boss.y - 15);
    ctx.lineTo(x + 30, boss.y + 5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 60, boss.y + 10);
    ctx.lineTo(x + 70, boss.y - 15);
    ctx.lineTo(x + 50, boss.y + 5);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x + 30, boss.y + 15, 8, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 50, boss.y + 15, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(x + 32, boss.y + 17, 4, 0, Math.PI * 2);
    ctx.arc(x + 52, boss.y + 17, 4, 0, Math.PI * 2);
    ctx.fill();

    // Mouth
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(x + 40, boss.y + 35, 12, 0, Math.PI);
    ctx.fill();

    ctx.globalAlpha = 1;

    // Health bar
    ctx.fillStyle = '#333';
    ctx.fillRect(x, boss.y - 30, 80, 10);
    ctx.fillStyle = boss.health > 2 ? '#27ae60' : '#e74c3c';
    ctx.fillRect(x + 2, boss.y - 28, (76 * boss.health / boss.maxHealth), 6);
}

function drawBossFireballs() {
    for (let bf of boss.fireballs) {
        const x = bf.x - cameraX;
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(x, bf.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.arc(x, bf.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(x, bf.y, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawFireballs() {
    for (let fb of fireballs) {
        const x = fb.x - cameraX;
        ctx.fillStyle = '#ff9f43';
        ctx.beginPath();
        ctx.arc(x, fb.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(x, fb.y, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawGoal() {
    const x = goal.x - cameraX;
    if (x < -50 || x > canvas.width + 100) return;

    // Pole
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(x, goal.y, 10, goal.poleHeight);

    // Ball on top
    ctx.fillStyle = '#f1c40f';
    ctx.beginPath();
    ctx.arc(x + 5, goal.y, 15, 0, Math.PI * 2);
    ctx.fill();

    // Flag
    if (!goal.reached) {
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(x + 10, goal.y + 10);
        ctx.lineTo(x + 60, goal.y + 30);
        ctx.lineTo(x + 10, goal.y + 50);
        ctx.fill();
    } else {
        // Player sliding
        ctx.save();
        ctx.translate(x + 5, goal.y + goal.playerY);
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(-16, 0, 32, 40);
        ctx.fillStyle = '#fdbf60';
        ctx.fillRect(-12, -8, 24, 16);
        ctx.restore();
    }

    // Castle
    const castleX = x + 80;
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(castleX, goal.y + 60, 120, 140);
    ctx.fillStyle = '#922b21';
    ctx.fillRect(castleX + 40, goal.y + 120, 40, 80);
    // Towers
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(castleX - 20, goal.y + 20, 40, 40);
    ctx.fillRect(castleX + 100, goal.y + 20, 40, 40);
    // Flags
    ctx.fillStyle = '#f1c40f';
    ctx.beginPath();
    ctx.moveTo(castleX, goal.y + 10);
    ctx.lineTo(castleX + 20, goal.y + 25);
    ctx.lineTo(castleX, goal.y + 40);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(castleX + 120, goal.y + 10);
    ctx.lineTo(castleX + 140, goal.y + 25);
    ctx.lineTo(castleX + 120, goal.y + 40);
    ctx.fill();
}

function drawParticles() {
    for (let p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 50;
        ctx.fillRect(p.x - cameraX, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
}

function drawTextPopups() {
    for (let t of textPopups) {
        ctx.fillStyle = t.color;
        ctx.globalAlpha = t.life / 60;
        ctx.font = 'bold 16px Arial';
        ctx.fillText(t.text, t.x - cameraX, t.y);
    }
    ctx.globalAlpha = 1;
}

function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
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

function drawVictory() {
    if (victoryTimer > 60) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const hue = (Date.now() / 20) % 360;
        ctx.fillStyle = `hsl(${hue}, 100%, 60%)`;
        ctx.font = 'bold 50px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('VICTORY!', canvas.width / 2, canvas.height / 2 - 40);

        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 30px Arial';
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 20);

        ctx.fillStyle = '#fff';
        ctx.font = '20px Arial';
        ctx.fillText('You defeated the boss and saved the kingdom!', canvas.width / 2, canvas.height / 2 + 60);
        ctx.fillText('Press R to Play Again', canvas.width / 2, canvas.height / 2 + 100);
        ctx.textAlign = 'left';
    }
}

function drawWarpTransition() {
    const progress = 1 - (warpTransition / 60);
    ctx.fillStyle = '#000';
    if (warpTransition > 30) {
        // Closing
        const size = (1 - (warpTransition - 30) / 30) * canvas.width;
        ctx.beginPath();
        ctx.arc(player.x - cameraX, player.y + 20, canvas.width - size, 0, Math.PI * 2);
        ctx.rect(0, 0, canvas.width, canvas.height);
        ctx.fill('evenodd');
    } else {
        // Opening
        const size = (warpTransition / 30) * canvas.width;
        ctx.beginPath();
        ctx.arc(player.x - cameraX, player.y + 20, canvas.width - size, 0, Math.PI * 2);
        ctx.rect(0, 0, canvas.width, canvas.height);
        ctx.fill('evenodd');
    }
}

function drawHUD() {
    // Boss warning
    if (player.x > 2700 && player.x < 2900 && boss.alive) {
        ctx.fillStyle = '#e74c3c';
        ctx.globalAlpha = 0.5 + Math.sin(Date.now() / 200) * 0.3;
        ctx.font = 'bold 30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('⚠ BOSS AHEAD ⚠', canvas.width / 2, 50);
        ctx.globalAlpha = 1;
        ctx.textAlign = 'left';
    }

    // Controls hint
    if (player.state === 'fire' && player.x < 1200) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '14px Arial';
        ctx.fillText('Press X or SHIFT to shoot fireballs!', 10, 30);
    }

    // Star timer
    if (player.starPower) {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(`★ ${Math.ceil(player.starTimer / 60)}s`, 10, 50);
    }
}

// ============================================
// MAIN GAME LOOP
// ============================================
function gameLoop() {
    // Apply slowmo
    for (let i = 0; i < (victory ? 1 : Math.ceil(1 / ScreenFX.slowmo)); i++) {
        if (i === 0 || ScreenFX.slowmo < 1) update();
    }

    ctx.save();
    ScreenFX.apply();

    drawBackground();

    // Draw level elements
    for (let platform of platforms) drawPlatform(platform);
    for (let mp of movingPlatforms) drawMovingPlatform(mp);
    for (let pipe of pipes) drawPipe(pipe);
    for (let coin of coins) drawCoin(coin);
    for (let pu of powerUps) drawPowerUp(pu);
    for (let enemy of enemies) drawEnemy(enemy);

    drawBoss();
    drawBossFireballs();
    drawFireballs();
    drawGoal();
    drawPlayer();
    drawParticles();
    drawTextPopups();
    drawHUD();

    ScreenFX.drawFlash();

    ctx.restore();

    if (warpTransition > 0) drawWarpTransition();
    if (gameOver) drawGameOver();
    if (victory) drawVictory();

    requestAnimationFrame(gameLoop);
}

// ============================================
// START GAME
// ============================================
console.log('🎮 Super Jump Adventure - Epic Edition');
console.log('Controls: Arrow keys/WASD to move, Space to jump, X/Shift to shoot (with fire power)');
console.log('Down arrow on green pipes to warp!');
gameLoop();
