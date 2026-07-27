/* ==========================================================================
   GSAP + SCROLLREVEAL + TYPED.JS + COUNTER ANIMATIONS
   ========================================================================== */

/* ---- AOS init ---- */
if (typeof AOS !== 'undefined'){
  AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true, offset: 60 });
}

/* ---- Typed.js hero role ---- */
if (typeof Typed !== 'undefined'){
  new Typed('#typedRole', {
    strings: ['AI & Full Stack Developer', 'Machine Learning Engineer', 'Automation Builder', 'UI/UX Enthusiast'],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1600,
    loop: true,
    showCursor: false
  });
}

/* ---- GSAP entrance timeline for hero ---- */
if (typeof gsap !== 'undefined'){
  gsap.registerPlugin(ScrollTrigger);

  const heroTl = gsap.timeline({ delay: 0.3 });
  heroTl
    .from('.hero-greet', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .from('.hero-name', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.hero-role', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-desc', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .from('.hero-buttons .btn', { y: 20, opacity: 0, stagger: 0.15, duration: 0.5, ease: 'power3.out' }, '-=0.3')
    .from('.hero-socials a', { y: 20, opacity: 0, stagger: 0.08, duration: 0.4, ease: 'power3.out' }, '-=0.3')
    .from('.hero-photo-frame', { scale: 0.7, opacity: 0, duration: 1, ease: 'back.out(1.4)' }, '-=1')
    .from('.floating-badge', { scale: 0, opacity: 0, stagger: 0.15, duration: 0.5, ease: 'back.out(2)' }, '-=0.4');

  /* Section titles subtle reveal via ScrollTrigger (in addition to AOS) */
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
      scrollTrigger: { trigger: header, start: 'top 85%' },
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    });
  });

  /* Timeline dots pulse-in */
  gsap.utils.toArray('.timeline-dot').forEach(dot => {
    gsap.from(dot, {
      scrollTrigger: { trigger: dot, start: 'top 90%' },
      scale: 0, duration: 0.5, ease: 'back.out(3)'
    });
  });
}

/* ---- ScrollReveal fallback layer for extra elements ---- */
if (typeof ScrollReveal !== 'undefined'){
  ScrollReveal().reveal('.skill-card', { distance: '30px', origin: 'bottom', interval: 40, duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' });
}

/* ---- Animated counters ---- */
(function(){
  const counters = document.querySelectorAll('.counter');
  if(!counters.length) return;

  const runCounter = (el) => {
    const target = +el.getAttribute('data-target');
    let current = 0;
    const duration = 1600;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if(current >= target){
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ---- Certificate slider controls ---- */
(function(){
  const slider = document.getElementById('certSlider');
  const prev = document.getElementById('certPrev');
  const next = document.getElementById('certNext');
  if(!slider || !prev || !next) return;

  const scrollAmount = 264;
  prev.addEventListener('click', () => slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));
  next.addEventListener('click', () => slider.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
})();

/* ---- Live clock ---- */
(function(){
  const clockEl = document.getElementById('liveClock');
  if(!clockEl) return;
  function tick(){
    const now = new Date();
    const h = String(now.getHours()).padStart(2,'0');
    const m = String(now.getMinutes()).padStart(2,'0');
    const s = String(now.getSeconds()).padStart(2,'0');
    clockEl.textContent = `${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
})();
