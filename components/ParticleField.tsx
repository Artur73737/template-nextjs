'use client';

import React, { useEffect, useRef } from 'react';

// ============================================
// PARTICLE FIELD — canvas animation overlay
// ============================================

interface Particle {
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        opacity: number;
}

const PARTICLE_COUNT = 80;
const CONNECTION_DISTANCE = 120;
const SPEED = 0.4;

const createParticle = (width: number, height: number): Particle => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * SPEED,
        vy: (Math.random() - 0.5) * SPEED,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
});

const ParticleField: React.FC = () => {
        const canvasRef = useRef<HTMLCanvasElement>(null);
        const animationRef = useRef<number>(0);
        const particlesRef = useRef<Particle[]>([]);

        useEffect(() => {
                const canvas = canvasRef.current;
                if (!canvas) return;

                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                const resize = () => {
                        const parent = canvas.parentElement;
                        canvas.width = parent?.clientWidth ?? window.innerWidth;
                        canvas.height = parent?.clientHeight ?? window.innerHeight;
                        particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
                                createParticle(canvas.width, canvas.height)
                        );
                };

                resize();
                window.addEventListener('resize', resize);

                const draw = () => {
                        const { width, height } = canvas;
                        ctx.clearRect(0, 0, width, height);

                        const particles = particlesRef.current;

                        // Update positions
                        for (const p of particles) {
                                p.x += p.vx;
                                p.y += p.vy;
                                if (p.x < 0 || p.x > width) p.vx *= -1;
                                if (p.y < 0 || p.y > height) p.vy *= -1;
                        }

                        // Draw connections
                        for (let i = 0; i < particles.length; i++) {
                                for (let j = i + 1; j < particles.length; j++) {
                                        const dx = particles[i].x - particles[j].x;
                                        const dy = particles[i].y - particles[j].y;
                                        const dist = Math.sqrt(dx * dx + dy * dy);

                                        if (dist < CONNECTION_DISTANCE) {
                                                const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
                                                ctx.beginPath();
                                                ctx.moveTo(particles[i].x, particles[i].y);
                                                ctx.lineTo(particles[j].x, particles[j].y);
                                                ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                                                ctx.lineWidth = 0.5;
                                                ctx.stroke();
                                        }
                                }
                        }

                        // Draw dots
                        for (const p of particles) {
                                ctx.beginPath();
                                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                                ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
                                ctx.fill();
                        }

                        animationRef.current = requestAnimationFrame(draw);
                };

                draw();

                return () => {
                        cancelAnimationFrame(animationRef.current);
                        window.removeEventListener('resize', resize);
                };
        }, []);

        return (
                <canvas
                        ref={canvasRef}
                        className="absolute inset-0 w-full h-full"
                        aria-hidden="true"
                />
        );
};

export default ParticleField;
