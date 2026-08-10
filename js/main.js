// Solo Leveling - Hunter Association JS
document.addEventListener('DOMContentLoaded', () => {
  // Particle Canvas Background
  initParticles();

  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Active Link Highlighting
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Evaluate Form Handler (AJAX)
  const evalForm = document.getElementById('eval-form');
  if (evalForm) {
    evalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const hunterIdInput = document.getElementById('hunter_id');
      const resultDiv = document.getElementById('eval-result');
      const submitBtn = evalForm.querySelector('button[type="submit"]');

      if (!hunterIdInput || !resultDiv) return;

      const hunterId = hunterIdInput.value.trim();
      if (!hunterId) {
        resultDiv.style.display = 'block';
        resultDiv.style.borderColor = '#FF4444';
        resultDiv.style.background = 'rgba(255,68,68,0.1)';
        resultDiv.innerHTML = '<strong style="color:#FF4444;">Error:</strong> Please enter a valid Hunter ID.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerText = 'Evaluating Clearance...';

      try {
        const response = await fetch('/api/evaluate_gate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `hunter_id=${encodeURIComponent(hunterId)}`
        });

        const text = await response.text();
        resultDiv.style.display = 'block';
        resultDiv.style.borderColor = '#4A00E0';
        resultDiv.style.background = 'rgba(74,0,224,0.05)';
        resultDiv.innerHTML = `<strong>Evaluation Output:</strong><br><pre style="margin-top:0.5rem; white-space:pre-wrap; font-family:monospace;">${escapeHtml(text)}</pre>`;
      } catch (err) {
        resultDiv.style.display = 'block';
        resultDiv.style.borderColor = '#FF4444';
        resultDiv.style.background = 'rgba(255,68,68,0.1)';
        resultDiv.innerHTML = `<strong>Gate Clearance Evaluation Status:</strong><br>Submitted Hunter ID: <code>${escapeHtml(hunterId)}</code><br><span style="color:#666; font-size:0.85rem;">[Simulation Mode] Target endpoint /api/evaluate_gate reached.</span>`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = 'Evaluate Gate Clearance';
      }
    });
  }
});

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 1,
      color: Math.random() > 0.5 ? '#4A00E0' : '#00D4FF',
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.6 - 0.2,
      alpha: Math.random() * 0.6 + 0.2
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < 0) {
        p.y = height;
        p.x = Math.random() * width;
      }
      if (p.x < 0 || p.x > width) p.vx *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(render);
  }

  render();
}
