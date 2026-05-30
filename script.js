gsap.registerPlugin(ScrollTrigger);

function initThreeJS() {
  const container = document.getElementById('three-container');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);
  
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 2000;
  const posArray = new Float32Array(particlesCount * 3);
  const colorsArray = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount * 3; i += 3) {
    posArray[i] = (Math.random() - 0.5) * 15;
    posArray[i + 1] = (Math.random() - 0.5) * 15;
    posArray[i + 2] = (Math.random() - 0.5) * 15;
    
    // Red gradient colors
    colorsArray[i] = 1.0; // R
    colorsArray[i + 1] = Math.random() * 0.3; // G
    colorsArray[i + 2] = Math.random() * 0.3; // B
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));
  
  const material = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
  });
  
  const particlesMesh = new THREE.Points(particlesGeometry, material);
  scene.add(particlesMesh);
  
  camera.position.z = 5;
  
  let mouseX = 0;
  let mouseY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });
  
  function animate() {
    requestAnimationFrame(animate);
    
    particlesMesh.rotation.x += 0.002;
    particlesMesh.rotation.y += 0.003;
    
    particlesMesh.rotation.x += mouseY * 0.002;
    particlesMesh.rotation.y += mouseX * 0.002;
    
    renderer.render(scene, camera);
  }
  
  animate();
  
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function initGSAP() {
  gsap.from('.hero-line', {
    y: 120,
    opacity: 0,
    duration: 1.2,
    stagger: 0.25,
    ease: 'power4.out',
  });
  
  gsap.from('.hero-subtitle', {
    y: 60,
    opacity: 0,
    duration: 1,
    delay: 0.8,
    ease: 'power3.out',
  });
  
  gsap.from('.hero-buttons', {
    y: 60,
    opacity: 0,
    duration: 1,
    delay: 1,
    ease: 'power3.out',
  });
  
  gsap.from('.hero-trust', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 1.3,
    ease: 'power2.out',
  });
  
  gsap.utils.toArray('.gallery-image, .feature-card, .pricing-card, .section-title, .section-description, .section-cta, .stat-card, .social-icon, .location-card, .earth, .earth-hint').forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
      y: 80,
      opacity: 0,
      duration: 1,
      delay: i * 0.1,
      ease: 'back.out(1.2)',
    });
  });
}

function initBarba() {
  barba.init({
    transitions: [{
      name: 'fade',
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          duration: 0.5,
        });
      },
      enter(data) {
        return gsap.from(data.next.container, {
          opacity: 0,
          duration: 0.5,
        });
      },
    }],
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initThreeJS();
  initGSAP();
  initBarba();
  
  // Navbar scroll effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Earth animation & click interaction
  const earth = document.getElementById('earth');
  let earthRotateX = 0;
  let earthRotateY = 0;
  let isHovering = false;
  let currentLocationIndex = 0;
  
  if (earth) {
    const earthContainer = document.querySelector('.earth-container');
    const locationCards = document.querySelectorAll('.location-card');
    
    earthContainer.addEventListener('mouseenter', () => {
      isHovering = true;
    });
    
    earthContainer.addEventListener('mousemove', (e) => {
      const rect = earthContainer.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      earthRotateX = y * 15;
      earthRotateY = x * 15;
    });
    
    earthContainer.addEventListener('mouseleave', () => {
      isHovering = false;
      earthRotateX = 0;
      earthRotateY = 0;
    });
    
    earthContainer.addEventListener('click', () => {
      locationCards.forEach((card, index) => {
        if (index === currentLocationIndex) {
          card.classList.add('active');
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          card.classList.remove('active');
        }
      });
      
      currentLocationIndex = (currentLocationIndex + 1) % locationCards.length;
    });
    
    function animateEarth() {
      earth.style.transform = `rotateY(${earthRotateY}deg) rotateX(${earthRotateX}deg)`;
      requestAnimationFrame(animateEarth);
    }
    
    animateEarth();
  }
  
  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenuBtn = document.getElementById('closeMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  
  function toggleMenu() {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  }
  
  hamburger.addEventListener('click', toggleMenu);
  closeMenuBtn.addEventListener('click', toggleMenu);
  
  // Close menu when clicking a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
  });
  
  // Close menu when clicking outside
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      toggleMenu();
    }
  });
});
