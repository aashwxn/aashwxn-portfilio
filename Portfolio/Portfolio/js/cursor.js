/* ==========================================================================
   CUSTOM GLOWING CURSOR WITH TRAIL
   ========================================================================== */
(function(){
  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if(!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateOutline(){
    outlineX += (mouseX - outlineX) * 0.18;
    outlineY += (mouseY - outlineY) * 0.18;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  const hoverables = 'a, button, .btn, .skill-card, .project-card, input, textarea, .cert-card, .service-card';
  document.addEventListener('mouseover', (e) => {
    if(e.target.closest(hoverables)){
      outline.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if(e.target.closest(hoverables)){
      outline.classList.remove('hovered');
    }
  });

  document.addEventListener('mousedown', () => outline.style.transform = 'translate(-50%,-50%) scale(0.85)');
  document.addEventListener('mouseup', () => outline.style.transform = 'translate(-50%,-50%) scale(1)');
})();
