// Particle System for Hero Section - Snow Effect
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        
        this.resize();
        this.init();
        this.animate();
        
        // Event listeners
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });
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
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.update(this.canvas.height);
            particle.draw(this.ctx);
        });
        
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
        this.speed = Math.random() * 1 + 0.5; // Falling speed
        this.baseSize = Math.random() * 2 + 2; // Random size between 2-4px
    }
    
    update(canvasHeight) {
        // Fall down
        this.y += this.speed;
        
        // Gentle horizontal drift
        this.x += Math.sin(this.y * 0.01) * 0.3;
        
        // Reset if out of bounds or reached 80% height
        if (this.y > canvasHeight * 0.8 || this.x < -10 || this.x > this.canvas.width + 10) {
            this.reset();
        }
    }
    
    draw(ctx) {
        // Size decreases as particle goes down to 80% height
        const fadeEnd = this.canvas.height * 0.8;
        const fadeProgress = Math.max(0, Math.min(1, this.y / fadeEnd));
        
        // Size decreases gradually
        const size = this.baseSize * (1 - fadeProgress * 0.7);
        
        // Opacity also fades
        const opacity = 1 - fadeProgress * 0.6;
        
        if (opacity <= 0.1 || size <= 0.5) return;
        
        // Create radial gradient for smooth, quality snow effect
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.9})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${opacity * 0.6})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
        
        // Enable smooth rendering
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        // Draw with gradient
        ctx.beginPath();
        ctx.arc(this.x, this.y, size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Add soft glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(255, 255, 255, ${opacity * 0.3})`;
        
        // Draw inner core for definition
        ctx.beginPath();
        ctx.arc(this.x, this.y, size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.95})`;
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
