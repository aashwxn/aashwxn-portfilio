/* ==========================================================================
   MAIN APP LOGIC — loader, navbar, mobile menu, scroll progress,
   back-to-top, mouse spotlight, active link highlighting, contact form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Year in footer ---- */
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Loader ---- */
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('loaderProgress');
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 18;
    if(progress >= 100){
      progress = 100;
      clearInterval(progressInterval);
      setTimeout(() => {
        if(loader) loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }, 350);
    }
    if(progressBar) progressBar.style.width = progress + '%';
  }, 180);

  window.addEventListener('load', () => {
    setTimeout(() => {
      if(loader) loader.classList.add('hidden');
    }, 600);
  });

  /* ---- Navbar scroll state ---- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if(navbar) navbar.classList.toggle('scrolled', scrollY > 40);
    if(backToTop) backToTop.classList.toggle('show', scrollY > 500);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    if(scrollProgress) scrollProgress.style.width = scrolled + '%';
  });

  if(backToTop){
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---- Mobile menu toggle ---- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if(menuToggle && navLinks){
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---- Active link highlighting on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      if(window.scrollY >= sectionTop){
        currentId = section.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.remove('active-link');
      if(link.getAttribute('href') === `#${currentId}`){
        link.classList.add('active-link');
      }
    });
  });

  /* ---- Mouse spotlight follow ---- */
  const spotlight = document.getElementById('mouseSpotlight');
  window.addEventListener('mousemove', (e) => {
    if(spotlight){
      spotlight.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
    }
  });

  /* ---- Contact form (client-side only demo handling) ---- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if(!name || !email || !message){
        if(status) status.textContent = 'Please fill in all required fields.';
        return;
      }

      if(status) status.textContent = 'Sending...';

      setTimeout(() => {
        if(status) status.textContent = `Thanks ${name}! Your message has been noted — I'll get back to you at ${email} soon.`;
        form.reset();
      }, 900);
    });
  }

  /* ---- Smooth anchor scrolling (fallback for older browsers) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if(targetId.length > 1){
        const target = document.querySelector(targetId);
        if(target){
          e.preventDefault();
          const offset = 90;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

});
