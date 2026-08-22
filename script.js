// ============================================================
// نجوم وشهب متحركة
// ============================================================

const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');

let W, H;

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ===== النجوم الثابتة =====
const stars = [];
const NUM_STARS = 180;

for (let i = 0; i < NUM_STARS; i++) {
    stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        radius: Math.random() * 1.4 + 0.4,
        brightness: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.005 + 0.002,
        phase: Math.random() * Math.PI * 2
    });
}

// ===== الشهب =====
const meteors = [];

function createMeteor() {
    return {
        x: Math.random() * W * 0.8,
        y: Math.random() * H * 0.3,
        length: Math.random() * 120 + 60,
        speed: Math.random() * 6 + 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        life: 1,
        decay: Math.random() * 0.008 + 0.004,
        active: true
    };
}

let meteorTimer = 0;

function drawStars(time) {
    ctx.clearRect(0, 0, W, H);

    // === رسم النجوم ===
    for (const s of stars) {
        const flicker = 0.6 + 0.4 * Math.sin(time * s.speed + s.phase);
        const alpha = s.brightness * flicker;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();

        if (s.radius > 1) {
            ctx.shadowColor = `rgba(255, 255, 255, ${alpha * 0.3})`;
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    // === رسم الشهب ===
    for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (!m.active) continue;

        const dx = Math.cos(m.angle) * m.length;
        const dy = Math.sin(m.angle) * m.length;

        const gradient = ctx.createLinearGradient(m.x, m.y, m.x - dx, m.y - dy);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${m.life * 0.9})`);
        gradient.addColorStop(0.3, `rgba(255, 255, 255, ${m.life * 0.5})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - dx, m.y - dy);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.5 * m.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${m.life * 0.8})`;
        ctx.shadowColor = `rgba(200, 200, 255, ${m.life * 0.4})`;
        ctx.shadowBlur = 18;
        ctx.fill();
        ctx.shadowBlur = 0;

        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.life -= m.decay;

        if (m.life <= 0 || m.x > W + 50 || m.y > H + 50) {
            m.active = false;
            meteors.splice(i, 1);
        }
    }

    // === توليد شهب جديدة ===
    meteorTimer++;
    if (meteorTimer > 80 + Math.random() * 120) {
        if (meteors.length < 5) {
            meteors.push(createMeteor());
        }
        meteorTimer = 0;
    }

    requestAnimationFrame(drawStars);
}

// ===== تشغيل الحركة =====
requestAnimationFrame(drawStars);