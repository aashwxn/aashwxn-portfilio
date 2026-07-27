/* ==========================================================================
   PARTICLES.JS CONFIG + THREE.JS AMBIENT BACKGROUND + PHOTO PARTICLE BURST
   ========================================================================== */

/* ---- Particles.js interactive network ---- */
if (typeof particlesJS !== 'undefined'){
  particlesJS('particles-js', {
    particles:{
      number:{ value:70, density:{ enable:true, value_area:900 } },
      color:{ value:['#a855f7','#38bdf8','#7c3aed'] },
      shape:{ type:'circle' },
      opacity:{ value:0.5, random:true },
      size:{ value:2.6, random:true },
      line_linked:{ enable:true, distance:140, color:'#7c3aed', opacity:0.25, width:1 },
      move:{ enable:true, speed:1.1, direction:'none', random:true, straight:false, out_mode:'out' }
    },
    interactivity:{
      detect_on:'window',
      events:{
        onhover:{ enable:true, mode:'grab' },
        onclick:{ enable:true, mode:'push' },
        resize:true
      },
      modes:{
        grab:{ distance:160, line_linked:{ opacity:0.5 } },
        push:{ particles_nb:3 }
      }
    },
    retina_detect:true
  });
}

/* ---- Three.js floating orbs / lights ambient scene ---- */
(function(){
  const canvas = document.getElementById('bg-canvas');
  if(!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const group = new THREE.Group();
  scene.add(group);

  const colors = [0xa855f7, 0x38bdf8, 0x7c3aed, 0x2563eb];
  const geo = new THREE.IcosahedronGeometry(1, 0);

  for(let i=0;i<28;i++){
    const mat = new THREE.MeshBasicMaterial({
      color: colors[i % colors.length],
      wireframe:true,
      transparent:true,
      opacity:0.28
    });
    const mesh = new THREE.Mesh(geo, mat);
    const scale = Math.random()*1.6 + 0.4;
    mesh.scale.set(scale,scale,scale);
    mesh.position.set(
      (Math.random()-0.5)*60,
      (Math.random()-0.5)*40,
      (Math.random()-0.5)*30
    );
    mesh.userData = {
      speed: Math.random()*0.4 + 0.1,
      rotSpeed: (Math.random()-0.5)*0.01
    };
    group.add(mesh);
  }

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate(){
    requestAnimationFrame(animate);
    group.children.forEach((mesh) => {
      mesh.rotation.x += mesh.userData.rotSpeed;
      mesh.rotation.y += mesh.userData.rotSpeed;
      mesh.position.y += Math.sin(Date.now()*0.0002*mesh.userData.speed) * 0.01;
    });
    group.rotation.y += (mouseX*0.3 - group.rotation.y) * 0.02;
    group.rotation.x += (mouseY*0.15 - group.rotation.x) * 0.02;
    renderer.render(scene, camera);
  }
  animate();
})();

/* ---- Hero photo particle burst on hover ---- */
(function(){
  const canvas = document.getElementById('photoParticles');
  const frame = document.getElementById('heroPhoto');
  if(!canvas || !frame) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;

  function resize(){
    w = canvas.width = frame.offsetWidth + 120;
    h = canvas.height = frame.offsetHeight + 120;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
  }
  resize();
  window.addEventListener('resize', resize);

  function burst(){
    for(let i=0;i<26;i++){
      particles.push({
        x: w/2, y: h/2,
        vx: (Math.random()-0.5)*6,
        vy: (Math.random()-0.5)*6,
        life: 1,
        size: Math.random()*3+1.5,
        color: Math.random() > 0.5 ? '168,85,247' : '56,189,248'
      });
    }
  }

  function loop(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.02;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.color},${Math.max(p.life,0)})`;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
      ctx.fill();
    });
    particles = particles.filter(p => p.life > 0);
    requestAnimationFrame(loop);
  }
  loop();

  frame.addEventListener('mouseenter', burst);
  frame.addEventListener('click', burst);
})();
