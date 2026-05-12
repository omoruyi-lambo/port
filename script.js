/* =============================================
   DESKON ACADEMY — MAIN SCRIPT
   ============================================= */

/* ---- LOADING SCREEN (handled by enhanced loader below) ---- */

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---- HAMBURGER ---- */
function toggleNav() {
  const links = document.getElementById('navLinks');
  const hb = document.getElementById('hamburger');
  if (!links) return;
  links.classList.toggle('open');
  hb.classList.toggle('open');
}

/* ---- PARTICLES ---- */
(function initParticles() {
  const container = document.getElementById('particlesBg');
  if (!container) return;
  const count = window.innerWidth < 768 ? 16 : 32;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    const hue = Math.random() > 0.5 ? '#2143FF' : '#00D4FF';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${hue};
      --dur: ${Math.random() * 12 + 8}s;
      --delay: ${Math.random() * 10}s;
      --op: ${Math.random() * 0.12 + 0.05};
      --drift: ${(Math.random() - 0.5) * 120}px;
    `;
    container.appendChild(p);
  }
})();

/* ---- SCROLL REVEAL ---- */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
}
initReveal();

/* ---- COUNT-UP ANIMATION ---- */
function startCountUp() {
  document.querySelectorAll('.count-up').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    const suffix = el.dataset.suffix || '';
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const heroSection = document.querySelector('.hero-section');
if (heroSection) {
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { startCountUp(); obs.disconnect(); }
  }, { threshold: 0.3 });
  obs.observe(heroSection);
}

/* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- STUDENT CARD BUILDER ---- */
function buildStudentCard(s, index = 0) {
  const topSkills = s.skills.slice(0, 4);
  const delay = (index % 6) * 0.08;
  return `
    <article class="student-card reveal" style="animation-delay:${delay}s;" onclick="window.location.href='student.html?id=${s.id}'" role="link" tabindex="0">
      <div class="card-cover">
        <img src="${s.coverImage}" alt="${s.name} cover" loading="lazy"/>
        <div class="card-cover-overlay"></div>
      </div>
      <div class="card-body">
        <div class="card-avatar-wrap">
          <img src="${s.image}" alt="${s.name}" class="card-avatar" loading="lazy"/>
          ${s.available ? '<div class="available-dot" title="Open to Work"></div>' : ''}
        </div>
        <div class="card-name">${s.name}</div>
        <div class="card-role">${s.role}</div>
        <div class="card-meta">
          <span class="card-tag"><i class="fas fa-layer-group"></i>${s.track}</span>
          <span class="card-tag"><i class="fas fa-users"></i>${s.cohort}</span>
        </div>
        <p class="card-bio">${s.bio}</p>
        <div class="card-skills">
          ${topSkills.map(sk => `<span class="skill-chip">${sk.name}</span>`).join('')}
          ${s.skills.length > 4 ? `<span class="skill-chip">+${s.skills.length - 4}</span>` : ''}
        </div>
        <div class="card-footer">
          <a href="student.html?id=${s.id}" class="btn-view-portfolio" onclick="event.stopPropagation()">
            <i class="fas fa-eye"></i> View Portfolio
          </a>
          <a href="mailto:${s.email}" class="social-btn" style="flex-shrink:0;" onclick="event.stopPropagation()" title="Email">
            <i class="fas fa-envelope"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ---- KEYBOARD ENTER ON CARDS ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.classList.contains('student-card')) {
    e.target.click();
  }
});

/* ---- CURSOR GLOW EFFECT ---- */
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 0;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(33,67,255,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
    will-change: left, top;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

/* ---- CARD TILT EFFECT ---- */
document.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.student-card, .track-card').forEach(card => {
    const rect = card.getBoundingClientRect();
    if (
      e.clientX >= rect.left - 20 && e.clientX <= rect.right + 20 &&
      e.clientY >= rect.top - 20 && e.clientY <= rect.bottom + 20
    ) {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-8px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
    } else {
      card.style.transform = '';
    }
  });
});

/* ---- PROFILE SKILL BARS TRIGGER ---- */
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.level + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}
animateSkillBars();

/* ---- STAR BURST CLICK EFFECT ---- */
document.addEventListener('click', (e) => {
  if (!e.target.closest('.btn-primary, .btn-view-portfolio')) return;
  for (let i = 0; i < 10; i++) {
    const star = document.createElement('div');
    const angle = (i / 10) * 360;
    const distance = Math.random() * 60 + 30;
    star.style.cssText = `
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: ${Math.random() > 0.5 ? '#2143FF' : '#00D4FF'};
      transform: translate(-50%, -50%);
      animation: starBurst 0.6s ease forwards;
      --dx: ${Math.cos((angle * Math.PI) / 180) * distance}px;
      --dy: ${Math.sin((angle * Math.PI) / 180) * distance}px;
    `;
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 700);
  }
});

/* Inject star burst keyframes */
if (!document.getElementById('starBurstStyle')) {
  const style = document.createElement('style');
  style.id = 'starBurstStyle';
  style.textContent = `
    @keyframes starBurst {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

/* ---- GLITCH HOVER ON LOGO ---- */
const logoText = document.querySelector('.logo-text');
if (logoText) {
  logoText.addEventListener('mouseenter', () => {
    logoText.style.animation = 'none';
    setTimeout(() => logoText.style.animation = '', 10);
  });
}

/* ---- PAGE TRANSITION ---- */
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (
    href &&
    !href.startsWith('#') &&
    !href.startsWith('mailto') &&
    !href.startsWith('http') &&
    !href.startsWith('tel') &&
    href !== '#'
  ) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.3s ease';
      setTimeout(() => window.location.href = href, 280);
    });
  }
});

/* ---- BACK TO TOP ON LONG SCROLL ---- */
(function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  btn.style.cssText = `
    position: fixed;
    bottom: 28px;
    right: 28px;
    z-index: 99;
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, var(--primary), #3B5BFF);
    border: none;
    border-radius: 12px;
    color: white;
    font-size: 0.95rem;
    cursor: pointer;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.35s ease;
    box-shadow: 0 8px 20px rgba(33,67,255,0.4);
    pointer-events: none;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(20px)';
      btn.style.pointerEvents = 'none';
    }
  });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  btn.addEventListener('mouseenter', () => btn.style.transform = 'translateY(-3px)');
  btn.addEventListener('mouseleave', () => btn.style.transform = 'translateY(0)');
})();

/* =============================================
   PARALLAX BACKGROUND SCROLLING
   ============================================= */
(function initParallax() {
  const bgEls = document.querySelectorAll('[data-parallax]');
  if (!bgEls.length) return;

  function updateParallax() {
    const scrollY = window.scrollY;
    bgEls.forEach(el => {
      const section = el.closest('.section, .hero-section');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > winH) return;

      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const progress = (scrollY - (section.offsetTop - winH)) / (section.offsetHeight + winH);
      const offset = (progress - 0.5) * speed * 120;
      el.style.transform = `translateY(${offset}px) scale(1.15)`;
    });
  }

  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
})();

/* =============================================
   HERO PARALLAX (separate for hero bg)
   ============================================= */
(function heroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.25;
    heroBg.style.transform = `translateY(${offset}px) scale(1.1)`;
  }, { passive: true });
})();

/* =============================================
   ENHANCED SCROLL REVEAL (all directions)
   ============================================= */
(function initEnhancedReveal() {
  const allReveal = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-scale');
  if (!allReveal.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.revealDelay || 0;
        setTimeout(() => {
          e.target.classList.add('visible');
        }, delay * 1000);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  allReveal.forEach(el => obs.observe(el));
})();

/* =============================================
   MAGNETIC BUTTON HOVER EFFECT
   ============================================= */
(function initMagneticButtons() {
  document.querySelectorAll('.btn-primary, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      btn.style.transform = `translate(${dx * 6}px, ${dy * 4}px) translateY(-3px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* =============================================
   STAGGERED CHILDREN REVEAL
   ============================================= */
(function initStaggeredReveal() {
  const grids = document.querySelectorAll('.tracks-grid, .featured-grid, .students-grid');
  grids.forEach(grid => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.track-card, .student-card');
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 80);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    obs.observe(grid);
  });
})();

/* =============================================
   ENHANCED PARTICLE SYSTEM (stars + circles)
   ============================================= */
(function addStarParticles() {
  const container = document.getElementById('particlesBg');
  if (!container) return;
  const count = window.innerWidth < 768 ? 12 : 24;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'particle-star';
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.6 ? '#00D4FF' : 'white'};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      --dur: ${Math.random() * 3 + 2}s;
      --delay: ${Math.random() * 5}s;
      --op: ${Math.random() * 0.3 + 0.1};
    `;
    container.appendChild(star);
  }
})();

/* =============================================
   ENHANCED LOADING SCREEN EXIT
   ============================================= */
window.addEventListener('load', () => {
  const ls = document.getElementById('loadingScreen');
  if (!ls) return;
  setTimeout(() => {
    ls.style.transition = 'opacity 0.7s ease, visibility 0.7s ease';
    ls.classList.add('hidden');
  }, 1400);
  // Fade in body smoothly
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 200);
});

/* =============================================
   SECTION TITLE REVEAL SHIMMER
   ============================================= */
(function initTitleReveal() {
  const titles = document.querySelectorAll('.section-title');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = 'fadeInUp 0.8s cubic-bezier(0.4,0,0.2,1) both';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  titles.forEach(t => obs.observe(t));
})();

/* =============================================
   TRACK CARD RESET TILT ON LEAVE
   ============================================= */
document.addEventListener('mouseleave', (e) => {
  if (e.target.classList && (e.target.classList.contains('track-card') || e.target.classList.contains('student-card'))) {
    e.target.style.transform = '';
  }
}, true);
