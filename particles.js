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
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.update(this.mouse, this.canvas.height);
            particle.draw(this.ctx);
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
        this.y = Math.random() * canvas.height;
        this.baseSize = Math.random() * 3 + 1;
    }
    
    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = 0;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = Math.random() * 0.5 + 0.2;
        this.baseSize = Math.random() * 3 + 1;
    }
    
    update(mouse, canvasHeight) {
        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 100;
            
            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                this.vx += (dx / distance) * force * 0.5;
                this.vy += (dy / distance) * force * 0.5;
            }
        }
        
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Damping
        this.vx *= 0.98;
        this.vy *= 0.98;
        
        // Boundaries
        if (this.x < 0 || this.x > this.canvas.width) {
            this.vx *= -0.5;
            this.x = Math.max(0, Math.min(this.canvas.width, this.x));
        }
        
        // Reset if reaches 80% of canvas height (stops before "Hoş Geldiniz")
        if (this.y > canvasHeight * 0.8) {
            this.reset();
        }
    }
    
    draw(ctx) {
        // Size decreases as particle goes down to 80% height
        const fadeStart = this.canvas.height * 0.4;
        const fadeEnd = this.canvas.height * 0.8;
        const fadeProgress = Math.max(0, Math.min(1, (this.y - fadeStart) / (fadeEnd - fadeStart)));
        const size = this.baseSize * (1 - fadeProgress * 0.8);
        
        // Opacity also fades dramatically
        const opacity = 1 - fadeProgress;
        
        if (opacity <= 0.05) return; // Don't draw nearly invisible particles
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(255, 255, 255, ${opacity * 0.6})`;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        new ParticleSystem(canvas);
    }
});
