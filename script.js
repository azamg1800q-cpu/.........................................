// Page Navigation Elements
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');

const btnNext1 = document.getElementById('btn-next-1');
const btnNext2Container = document.getElementById('btn-next-2-container');
const btnNext2 = document.getElementById('btn-next-2');
const instructionText = document.querySelector('.instruction');
const flowerField = document.getElementById('flower-field');

let clickCount = 0;

// Centralized navigation logic
function switchPage(fromPage, toPage) {
    fromPage.classList.remove('is-active');
    fromPage.classList.add('is-hidden');
    
    setTimeout(() => {
        toPage.classList.remove('is-hidden');
        toPage.classList.add('is-active');
    }, 1000); 
}

btnNext1.addEventListener('click', () => {
    switchPage(page1, page2);
});

btnNext2.addEventListener('click', () => {
    switchPage(page2, page3);
    setTimeout(startHearts, 500); // Trigger canvas animation
});

// Returns an SVG string of a beautiful layered flower
function getSvg(index) {
    const palettes = [
        // Pink and Soft Rose
        ['#ff7eb3', '#ff758c', '#ffb3d1', '#ff4d85', '#ffd1dc'],
        // White / Ivory
        ['#ffffff', '#fff0f5', '#ffe4e1', '#ffb6c1', '#fffafa'],
        // Deep Romantic Pink
        ['#d81b60', '#e91e63', '#f06292', '#c2185b', '#f8bbd0']
    ];
    
    // Choose palette
    const p = palettes[index % palettes.length];
    
    // The SVGs use multiple layered bezier paths rotated to form petals
    return `
    <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(50,50)">
            <!-- Outer Petals Layer -->
            <path d="M0,0 C30,-40 50,-20 0,-45 C-50,-20 -30,-40 0,0" fill="${p[0]}" transform="rotate(0)" />
            <path d="M0,0 C30,-40 50,-20 0,-45 C-50,-20 -30,-40 0,0" fill="${p[1]}" transform="rotate(72)" />
            <path d="M0,0 C30,-40 50,-20 0,-45 C-50,-20 -30,-40 0,0" fill="${p[2]}" transform="rotate(144)" />
            <path d="M0,0 C30,-40 50,-20 0,-45 C-50,-20 -30,-40 0,0" fill="${p[3]}" transform="rotate(216)" />
            <path d="M0,0 C30,-40 50,-20 0,-45 C-50,-20 -30,-40 0,0" fill="${p[0]}" transform="rotate(288)" />
            
            <!-- Inner Petals Layer -->
            <path d="M0,0 C20,-30 35,-10 0,-35 C-35,-10 -20,-30 0,0" fill="${p[2]}" transform="rotate(36)" />
            <path d="M0,0 C20,-30 35,-10 0,-35 C-35,-10 -20,-30 0,0" fill="${p[3]}" transform="rotate(108)" />
            <path d="M0,0 C20,-30 35,-10 0,-35 C-35,-10 -20,-30 0,0" fill="${p[0]}" transform="rotate(180)" />
            <path d="M0,0 C20,-30 35,-10 0,-35 C-35,-10 -20,-30 0,0" fill="${p[1]}" transform="rotate(252)" />
            <path d="M0,0 C20,-30 35,-10 0,-35 C-35,-10 -20,-30 0,0" fill="${p[2]}" transform="rotate(324)" />
            
            <!-- Center Stamen -->
            <circle cx="0" cy="0" r="6" fill="${p[4]}" />
        </g>
    </svg>`;
}

// Sparkle particle effect
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    // Random position offset around the center
    sparkle.style.left = `${x + (Math.random() * 60 - 30)}px`;
    sparkle.style.top = `${y + (Math.random() * 60 - 30)}px`;
    
    const size = Math.random() * 6 + 2;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    
    flowerField.appendChild(sparkle);
    
    // Cleanup particle
    setTimeout(() => {
        if(sparkle.parentNode) sparkle.remove();
    }, 1200);
}

// Generate roses on click
flowerField.addEventListener('click', (e) => {
    // Hide instruction on first interaction
    if (clickCount === 0) {
        instructionText.style.opacity = '0';
        setTimeout(() => {
            if(instructionText.parentNode) instructionText.remove();
        }, 1000);
    }
    
    clickCount++;
    
    // Show Next button after a few flowers
    if (clickCount >= 7) {
        btnNext2Container.classList.remove('hidden');
    }
    
    const x = e.clientX;
    const y = e.clientY;
    
    // Anchor container to position things precisely at cursor
    const roseContainer = document.createElement('div');
    roseContainer.classList.add('rose-container');
    roseContainer.style.left = `${x}px`;
    roseContainer.style.top = `${y}px`;
    
    // Static transforms applied directly 
    const rotation = Math.random() * 360;
    roseContainer.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
    
    // Bloom wrapper child element performs CSS animation independently
    const roseBloom = document.createElement('div');
    roseBloom.classList.add('rose-bloom');
    
    // Pass dynamic scale to CSS variables
    const scale = 0.6 + Math.random() * 0.8;
    roseBloom.style.setProperty('--scale', scale.toString());
    
    // Randomly select one of the flower types
    roseBloom.innerHTML = getSvg(Math.floor(Math.random() * 3));
    
    roseContainer.appendChild(roseBloom);
    flowerField.appendChild(roseContainer);
    
    // Spawn surrounding sparkles
    for (let i = 0; i < 6; i++) {
        setTimeout(() => createSparkle(x, y), Math.random() * 400);
    }
});

// Canvas Soft Hearts Loop Logic
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');
let hearts = [];
let animationFrameId;

// Keep canvas full screen
function resizeCanvas() {
    if(!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Heart {
    constructor() {
        this.reset();
        // Distribute them evenly initially
        this.y = Math.random() * canvas.height; 
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;
        this.size = Math.random() * 15 + 5;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.color = Math.random() > 0.5 ? `rgba(255, 126, 179, ${this.opacity})` : `rgba(255, 255, 255, ${this.opacity})`;
        this.swing = Math.random() * 3;
        this.swingSpeed = Math.random() * 0.05 + 0.01;
        this.angle = Math.random() * Math.PI * 2;
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x + Math.sin(this.angle) * this.swing, this.y);
        ctx.scale(this.size / 20, this.size / 20);
        ctx.beginPath();
        // Path mapped to create a very nice balanced heart
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(-15, -10, -30, 10, 0, 30);
        ctx.bezierCurveTo(30, 10, 15, -10, 0, 5);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
    
    update() {
        this.y -= this.speed;
        this.angle += this.swingSpeed;
        
        // Loop back to bottom if floating past screen
        if (this.y < -50) {
            this.reset();
        }
    }
}

function initHearts() {
    hearts = [];
    for (let i = 0; i < 40; i++) {
        hearts.push(new Heart());
    }
}

function animateHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    
    animationFrameId = requestAnimationFrame(animateHearts);
}

function startHearts() {
    if (hearts.length === 0) {
        initHearts();
        animateHearts();
    }
}
