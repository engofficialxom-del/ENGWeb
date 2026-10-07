// Particle System for Hero Section
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null };
        this.particleCount = 80;
        
        this.resize();
        this.init();
        this.animate();
        
        // Event listeners
        window.addEventListener('resize', () => this.resize());
        canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e));
        canvas.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }
    
    resize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }
    
    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = e.clientX - rect.left;
        this.mouse.y = e.clientY - rect.top;
    }
    
    handleTouchMove(e) {
        e.preventDefault();
        const rect = this.canvas.getBoundingClientRect();
        const touch = e.touches[0];
        this.mouse.x = touch.clientX - rect.left;
        this.mouse.y = touch.clientY - rect.top;
    }
    
    init() {
        this.particles = [];
        // Create grid layout instead of random positions
        const cols = 20; // Number of columns
        const rows = 15; // Number of rows
        const spacingX = this.canvas.width / (cols + 1);
        const spacingY = (this.canvas.height * 0.8) / (rows + 1);
        
        for (let row = 1; row <= rows; row++) {
            for (let col = 1; col <= cols; col++) {
                const x = col * spacingX;
                const y = row * spacingY;
                this.particles.push(new Particle(this.canvas, x, y));
            }
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.update(this.mouse, this.canvas.height);
            particle.draw(this.ctx, this.mouse);
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvas, x, y) {
        this.canvas = canvas;
        this.x = x;
        this.y = y;
        this.baseSize = 2.5; // Consistent base size
    }
    
    update(mouse, canvasHeight) {
        // Particles don't move, they stay in place
        // No position update needed
    }
    
    draw(ctx, mouse) {
        // Size decreases as particle goes down to 80% height
        const fadeStart = 0;
        const fadeEnd = this.canvas.height * 0.8;
        const fadeProgress = Math.max(0, Math.min(1, (this.y - fadeStart) / (fadeEnd - fadeStart)));
        
        // Base size decreases from top to bottom
        let size = this.baseSize * (1 - fadeProgress * 0.6);
        
        // Mouse interaction - grow when mouse is near
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 150;
            
            if (distance < maxDistance) {
                const proximity = (maxDistance - distance) / maxDistance;
                size += proximity * 4; // Grow up to 4px bigger when mouse is near
            }
        }
        
        // Opacity fades as particles go down
        const opacity = 1 - fadeProgress * 0.7;
        
        if (opacity <= 0.1 || size <= 0.3) return; // Don't draw nearly invisible particles
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(255, 255, 255, ${opacity * 0.5})`;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
});
