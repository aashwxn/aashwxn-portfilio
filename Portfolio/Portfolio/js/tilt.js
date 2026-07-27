/* ==========================================================================
   VANILLA-TILT INITIALIZATION — 3D tilt on photo & project cards
   ========================================================================== */
(function(){
  function initTilt(){
    if(typeof VanillaTilt === 'undefined') return;

    VanillaTilt.init(document.querySelectorAll('.hero-photo-frame'), {
      max: 18,
      speed: 400,
      glare: true,
      'max-glare': 0.35,
      scale: 1.06,
      perspective: 900
    });

    VanillaTilt.init(document.querySelectorAll('.about-photo-frame'), {
      max: 10,
      speed: 400,
      glare: true,
      'max-glare': 0.2,
      scale: 1.02,
      perspective: 1200
    });

    VanillaTilt.init(document.querySelectorAll('.project-card'), {
      max: 8,
      speed: 300,
      glare: true,
      'max-glare': 0.15,
      scale: 1.02,
      perspective: 1200
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initTilt);
  } else {
    initTilt();
  }
})();

/* ---- Magnetic buttons ---- */
(function(){
  const magnets = document.querySelectorAll('.magnetic');
  magnets.forEach(magnet => {
    magnet.addEventListener('mousemove', (e) => {
      const rect = magnet.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      magnet.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
    });
    magnet.addEventListener('mouseleave', () => {
      magnet.style.transform = 'translate(0,0)';
    });
  });
})();
