// Particle System for Hero Section - Air Effect
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        this.planeImage = null;
        this.planeLoaded = false;
        this.planeX = -200; // Start off screen
        this.planeY = 0;
        this.planeStartTime = Date.now();
        this.planeAnimationDelay = 3000; // 3 seconds delay
        this.planeAnimationDuration = 1500; // 1.5 seconds to reach position
        this.planeFloatOffset = 0;
        this.planeHovered = false;
        
        // Load plane image
        this.loadPlaneImage();
        
        // Add click handler for plane
        this.canvas.addEventListener('click', (e) => this.handlePlaneClick(e));
        this.canvas.addEventListener('mousemove', (e) => this.handlePlaneHover(e));
        this.canvas.style.cursor = 'default';
        
        this.resize();
        this.init();
        this.animate();
        
        // Event listeners
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });
    }
    
    loadPlaneImage() {
        this.planeImage = new Image();
        this.planeImage.onload = () => {
            this.planeLoaded = true;
        };
        this.planeImage.src = 'images/rc-eng.png';
    }
    
    resize() {
        // High DPI support for retina displays
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();
        
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
        
        this.ctx.scale(dpr, dpr);
        
        // Enable smooth rendering
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = 'high';
    }
    
    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }
    
    drawPlane() {
        if (!this.planeLoaded) return;
        
        const currentTime = Date.now();
        const elapsed = currentTime - this.planeStartTime;
        
        // Wait for delay
        if (elapsed < this.planeAnimationDelay) return;
        
        // Calculate animation progress
        const animationElapsed = elapsed - this.planeAnimationDelay;
        const progress = Math.min(1, animationElapsed / this.planeAnimationDuration);
        
        // Easing function for smooth animation
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        const easedProgress = easeOutCubic(progress);
        
        // Target position: above the text with some spacing
        const targetX = this.canvas.width * 0.5;
        const targetY = this.canvas.height * 0.30;
        
        // Animate from left to target position
        this.planeX = -200 + (targetX + 200) * easedProgress;
        this.planeY = targetY;
        
        // Continuous time-based animation (always running)
        const time = Date.now() * 0.001; // Convert to seconds
        
        // Smooth blend between movement and idle
        const idleBlend = easeOutCubic(progress); // 0 during movement, 1 when idle
        
        // Movement shake (active during travel, fades out)
        const movementShakeX = Math.sin(time * 3) * 1 * (1 - idleBlend);
        const movementShakeY = Math.cos(time * 2.5) * 1 * (1 - idleBlend);
        
        // Idle float (inactive during travel, fades in)
        const idleFloatX = Math.cos(time * 0.6) * 1 * idleBlend;
        const idleFloatY = Math.sin(time * 0.8) * 2 * idleBlend;
        
        // Combine movements seamlessly
        this.planeX += movementShakeX + idleFloatX;
        this.planeY += movementShakeY + idleFloatY;
        
        // Continuous tilt animation (blends smoothly)
        const movementTilt = Math.sin(time * 4) * 0.015 * (1 - idleBlend);
        const idleRoll = Math.sin(time * 0.8) * 0.02 * idleBlend;
        const idlePitch = Math.cos(time * 0.6) * 0.015 * idleBlend;
        
        const totalTilt = movementTilt + idleRoll + idlePitch;
        
        this.ctx.save();
        
        // Apply grayscale filter and low opacity (brighter on hover)
        this.ctx.globalAlpha = this.planeHovered ? 0.25 : 0.15;
        this.ctx.filter = 'grayscale(100%) brightness(1.2)';
        
        // Position and rotate
        this.ctx.translate(this.planeX, this.planeY);
        this.ctx.rotate(totalTilt);
        
        // Draw plane (scaled to reasonable size)
        const planeWidth = 200;
        const planeHeight = (this.planeImage.height / this.planeImage.width) * planeWidth;
        this.ctx.drawImage(
            this.planeImage,
            -planeWidth / 2,
            -planeHeight / 2,
            planeWidth,
            planeHeight
        );
        
        this.ctx.restore();
    }
    
    handlePlaneHover(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        
        // Check if mouse is over plane (approximate hitbox)
        const planeWidth = 200;
        const planeHeight = 100;
        const isOverPlane = 
            mouseX >= this.planeX - planeWidth / 2 &&
            mouseX <= this.planeX + planeWidth / 2 &&
            mouseY >= this.planeY - planeHeight / 2 &&
            mouseY <= this.planeY + planeHeight / 2;
        
        this.planeHovered = isOverPlane;
        this.canvas.style.cursor = isOverPlane ? 'pointer' : 'default';
    }
    
    handlePlaneClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        
        // Check if click is on plane
        const planeWidth = 200;
        const planeHeight = 100;
        const isOnPlane = 
            mouseX >= this.planeX - planeWidth / 2 &&
            mouseX <= this.planeX + planeWidth / 2 &&
            mouseY >= this.planeY - planeHeight / 2 &&
            mouseY <= this.planeY + planeHeight / 2;
        
        if (isOnPlane) {
            window.location.href = 'projects.html';
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw particles first (background)
        this.particles.forEach(particle => {
            particle.update(this.canvas.height);
            particle.draw(this.ctx);
        });
        
        // Draw plane on top
        this.drawPlane();
        
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
        // Start at random Y position for initial spread
        this.y = Math.random() * canvas.height;
    }
    
    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = -10;
        this.speedY = Math.random() * 0.3 + 0.2; // Slower, more subtle
        this.speedX = Math.random() * 0.5 - 0.25; // Horizontal drift
        this.baseSize = Math.random() * 1.5 + 1; // Smaller particles
    }
    
    update(canvasHeight) {
        // Gentle movement like air
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Subtle wave motion
        this.x += Math.sin(this.y * 0.01) * 0.2;
        
        // Reset if out of bounds
        if (this.y > canvasHeight * 0.8 || this.x < -10 || this.x > this.canvas.width + 10) {
            this.reset();
        }
    }
    
    draw(ctx) {
        // Gray air particles - very subtle
        const fadeEnd = this.canvas.height * 0.8;
        const fadeProgress = Math.max(0, Math.min(1, this.y / fadeEnd));
        
        const size = this.baseSize * (1 - fadeProgress * 0.5);
        const opacity = (1 - fadeProgress * 0.6) * 0.3; // Very low opacity
        
        if (opacity <= 0.05 || size <= 0.3) return;
        
        // Gray gradient for air effect
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size);
        gradient.addColorStop(0, `rgba(150, 150, 150, ${opacity})`);
        gradient.addColorStop(0.5, `rgba(130, 130, 130, ${opacity * 0.6})`);
        gradient.addColorStop(1, `rgba(110, 110, 110, 0)`);
        
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        // Draw subtle gray particle
        ctx.beginPath();
        ctx.arc(this.x, this.y, size * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        ctx.restore();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
});
