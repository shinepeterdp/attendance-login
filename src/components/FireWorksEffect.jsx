import React, { useEffect, useRef } from "react";

const FireworksEffect = () => {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let fireworkInterval;

    // Fullscreen canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const createParticle = (x, y, color) => {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 4 + 2;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
      };
    };

    const colors = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"];

    const launchFirework = () => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.5;
      for (let i = 0; i < 40; i++) {
        particles.current.push(
          createParticle(
            x,
            y,
            colors[Math.floor(Math.random() * colors.length)]
          )
        );
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02; // gravity
        p.alpha -= 0.015; // fade out
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
        if (p.alpha <= 0) {
          particles.current.splice(index, 1);
        }
      });
    };

    const animate = () => {
      draw();
      animationFrameId = requestAnimationFrame(animate);
    };

    // Launch fireworks every 500ms
    fireworkInterval = setInterval(launchFirework, 500);

    // Stop launching after 5 seconds
    setTimeout(() => {
      clearInterval(fireworkInterval);
    }, 5000);

    animate();

    return () => {
      clearInterval(fireworkInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
};

export default FireworksEffect;
