// ==========================================
// 1. STARS BACKGROUND
// ==========================================
(function createStars() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.id = 'stars-canvas';
  document.body.prepend(canvas);

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    alpha: Math.random(),
    speed: Math.random() * 0.02 + 0.005,
    drift: Math.random() * 0.3 - 0.15,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.alpha += s.speed;
      s.y -= 0.15;
      s.x += s.drift;
      if (s.alpha > 1 || s.alpha < 0.2) s.speed *= -1;
      if (s.y < -5) { s.y = canvas.height + 5; s.x = Math.random() * canvas.width; }
      if (s.x < -5 || s.x > canvas.width + 5) s.x = Math.random() * canvas.width;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(s.alpha) * 0.7})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// ==========================================
// 2. TYPING EFFECT
// ==========================================
(function typingEffect() {
  const words = ['I build websites.', 'I love coding.', 'I am a kid programmer.', 'I create cool stuff.'];
  const el = document.getElementById('typed-text');
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let speed = 80;

  function type() {
    const current = words[wordIndex];
    if (isDeleting) {
      el.textContent = current.substring(0, charIndex--);
      speed = 40;
    } else {
      el.textContent = current.substring(0, charIndex++);
      speed = 80;
    }

    if (!isDeleting && charIndex === current.length + 1) {
      isDeleting = true;
      speed = 1500;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }
    setTimeout(type, speed);
  }
  type();
})();

// ==========================================
// 3. HAMBURGER MENU
// ==========================================
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('active');
  });
});

// ==========================================
// 4. NAVBAR SCROLL EFFECT
// ==========================================
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  const current = window.scrollY;
  if (current > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScroll = current;

  // Back to top button
  const btn = document.getElementById('backToTop');
  if (current > 500) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
});

// ==========================================
// 5. SKILL BARS ANIMATION
// ==========================================
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const level = bar.getAttribute('data-level');
    bar.style.width = level;
  });
}

// ==========================================
// 6. COUNTER ANIMATION
// ==========================================
let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const suffix = target === 100 ? '+' : '+';
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      counter.textContent = current + suffix;
    }, 30);
  });
}

// ==========================================
// 7. SCROLL REVEAL (IntersectionObserver)
// ==========================================
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Trigger skill bars if skills section is visible
      if (entry.target.classList.contains('skills')) {
        animateSkillBars();
      }

      // Trigger counters if about section is visible
      if (entry.target.classList.contains('about')) {
        animateCounters();
      }

      // Stagger card reveals
      if (entry.target.classList.contains('skills') || entry.target.classList.contains('projects')) {
        entry.target.querySelectorAll('.reveal-card').forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 200);
        });
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Also observe sections for staggered children
document.querySelectorAll('.skills, .projects').forEach(el => {
  revealObserver.observe(el);
});

// ==========================================
// 8. 3D TILT EFFECT ON PROJECT CARDS
// ==========================================
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = y * -20;
    const rotateY = x * 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ==========================================
// 9. SPARKLE CURSOR EFFECT
// ==========================================
(function sparkles() {
  const container = document.getElementById('sparkle-container');
  const colors = ['#f093fb', '#f5576c', '#4facfe', '#43e97b', '#fff'];

  document.addEventListener('mousemove', (e) => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = (e.clientX - 3) + 'px';
    sparkle.style.top = (e.clientY - 3) + 'px';
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.boxShadow = `0 0 6px ${sparkle.style.background}`;
    container.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 800);
  });
})();

// ==========================================
// 10. CONTACT FORM HANDLING
// ==========================================
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button');
  const btnText = btn.querySelector('.btn-text');
  const btnIcon = btn.querySelector('.btn-icon');
  const originalText = btnText.textContent;
  const originalIcon = btnIcon.innerHTML;

  btnText.textContent = 'Message Sent!';
  btnIcon.innerHTML = '&#10003;';
  btn.style.background = 'linear-gradient(135deg, #43e97b, #38f9d7)';
  this.reset();

  setTimeout(() => {
    btnText.textContent = originalText;
    btnIcon.innerHTML = originalIcon;
    btn.style.background = '';
  }, 3000);
});

// ==========================================
// 11. PARALLAX ON HERO SHAPES
// ==========================================
document.querySelector('.hero').addEventListener('mousemove', (e) => {
  const shapes = document.querySelectorAll('.shape');
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  shapes.forEach((shape, i) => {
    const factor = (i + 1) * 5;
    shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

console.log('%c Made with ❤️ by Caleb the Kid Programmer! ', 'background: linear-gradient(135deg, #f093fb, #4facfe); color: #fff; font-size: 16px; padding: 10px 20px; border-radius: 8px; font-weight: bold;');
