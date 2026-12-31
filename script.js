/* ==========================================================================
   Mahaswi Kuttuboyina — Sky Blue & Slate Portfolio Interactions
   Pure HTML/CSS/Vanilla JS + Three.js (CDN with automatic static fallback)
   ========================================================================== */

(function () {
  "use strict";

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isReducedMotion = motionQuery.matches;
  let webglAvailable = false;

  const motionToggleBtn = document.getElementById("motion-toggle");
  const heroWrapper = document.getElementById("hero-3d-wrapper");

  function syncMotionState() {
    document.body.classList.toggle("reduced-motion", isReducedMotion);

    if (motionToggleBtn) {
      motionToggleBtn.setAttribute("aria-pressed", String(isReducedMotion));
      motionToggleBtn.textContent = isReducedMotion ? "Motion: Reduced" : "Motion: On";
    }

    if (heroWrapper) {
      heroWrapper.classList.toggle("is-static", isReducedMotion || !webglAvailable);
    }
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation & Active Link Highlighting
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinksList = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navLinksList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinksList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinksList.classList.contains("is-open")) {
        navLinksList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  const trackedTargets = document.querySelectorAll("main section[id], #education");

  if ("IntersectionObserver" in window && trackedTargets.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0 }
    );

    trackedTargets.forEach((target) => navObserver.observe(target));
  }

  /* ------------------------------------------------------------------------
     2. Subtle Scroll-Linked Movement & Section Reveals
     ------------------------------------------------------------------------ */
  const scrollProgressEl = document.getElementById("scroll-progress");
  const scrollSections = document.querySelectorAll(".scroll-section");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    scrollSections.forEach((sec) => revealObserver.observe(sec));
  } else {
    scrollSections.forEach((sec) => sec.classList.add("is-visible"));
  }

  let scrollTicking = false;

  function updateScrollEffects() {
    scrollTicking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

    if (scrollProgressEl) {
      scrollProgressEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (!isReducedMotion) {
      document.documentElement.style.setProperty("--scroll-y", String(scrollTop));
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     3. Interactive Card Spotlight & Restrained 3D Tilt
     ------------------------------------------------------------------------ */
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const plumCards = document.querySelectorAll(".plum-card");

  plumCards.forEach((card) => {
    card.addEventListener(
      "pointermove",
      (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        if (canHover && !isReducedMotion && card.classList.contains("tilt-card")) {
          const normX = (x / rect.width) * 2 - 1;
          const normY = (y / rect.height) * 2 - 1;
          const rotateY = normX * 3.2;
          const rotateX = -normY * 3.2;
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
        }
      },
      { passive: true }
    );

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("tilt-card")) {
        card.style.transform = "";
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Clickable / Tappable Project Detail Modal
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalStack = document.getElementById("modal-stack");
  const modalBody = document.getElementById("modal-body");
  const modalLinks = document.getElementById("modal-links");
  const modalCloseBtn = document.getElementById("modal-close");
  const projectCards = document.querySelectorAll(".project-card");
  let lastFocusedCard = null;

  function openProjectModal(card) {
    if (!modalBackdrop || !modalTitle || !modalStack || !modalBody || !modalLinks) return;

    const titleEl = card.querySelector(".project-title");
    const stackItems = card.querySelectorAll(".stack-list .stack-tag");
    const template = card.querySelector(".project-detail-template");
    const linkEls = card.querySelectorAll(".project-links a");

    modalTitle.textContent = titleEl ? titleEl.textContent : "";

    modalStack.innerHTML = "";
    stackItems.forEach((item) => {
      const li = document.createElement("li");
      li.className = "stack-tag mono";
      li.textContent = item.textContent;
      modalStack.appendChild(li);
    });

    modalBody.innerHTML = "";
    if (template && "content" in template) {
      modalBody.appendChild(template.content.cloneNode(true));
    }

    modalLinks.innerHTML = "";
    linkEls.forEach((link) => {
      modalLinks.appendChild(link.cloneNode(true));
    });

    lastFocusedCard = card;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedCard) {
      lastFocusedCard.focus();
      lastFocusedCard = null;
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      openProjectModal(card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.target.closest("a")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectModal(card);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. Subtle Lilac Particle Background
     ------------------------------------------------------------------------ */
  let bgAnimationId = null;

  function initLilacBackground() {
    const canvas = document.getElementById("bg-lilac-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const palette = [
      { r: 233, g: 213, b: 255 }, // Soft lilac
      { r: 216, g: 180, b: 254 }, // Main lilac
      { r: 192, g: 132, b: 252 }, // Orchid lilac
      { r: 243, g: 213, b: 232 }, // Rose lilac
      { r: 247, g: 243, b: 250 }, // Warm white
    ];

    let width = 0;
    let height = 0;
    let motes = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function seedMotes() {
      const count = Math.min(72, Math.max(30, Math.floor((width * height) / 24000)));
      motes = [];
      for (let i = 0; i < count; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2 - 0.04,
          r: 1.0 + Math.random() * 1.8,
          alpha: 0.14 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
        });
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedMotes();
    }

    resize();
    window.addEventListener("resize", resize);

    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!isReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          m.phase += 0.018;

          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) m.y = height + 10;
          if (m.y > height + 10) m.y = -10;
        }

        const pulse = 0.7 + 0.3 * Math.sin(m.phase);
        let alpha = m.alpha * pulse;

        if (!isReducedMotion && pointer.active) {
          const dist = Math.hypot(pointer.x - m.x, pointer.y - m.y);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.16;
            alpha = Math.min(0.55, alpha + 0.14);
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${m.color.r}, ${m.color.g}, ${m.color.b}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.color.r}, ${m.color.g}, ${m.color.b}, ${alpha})`;
        ctx.fill();
      }

      if (!isReducedMotion) {
        bgAnimationId = window.requestAnimationFrame(drawFrame);
      } else {
        bgAnimationId = null;
      }
    }

    drawFrame();

    return {
      restart() {
        if (bgAnimationId !== null) {
          window.cancelAnimationFrame(bgAnimationId);
          bgAnimationId = null;
        }
        drawFrame();
      },
    };
  }

  /* ------------------------------------------------------------------------
     6. Subtle 3D Lilac Glass Hero Forms (Three.js + Automatic Static Fallback)
     ------------------------------------------------------------------------ */
  let heroAnimationId = null;

  function initHero3D() {
    const canvas = document.getElementById("hero-3d-canvas");
    if (!heroWrapper || !canvas || typeof window.THREE === "undefined") {
      webglAvailable = false;
      syncMotionState();
      return null;
    }

    const THREE = window.THREE;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (_err) {
      webglAvailable = false;
      syncMotionState();
      return null;
    }

    webglAvailable = true;
    syncMotionState();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 5.4;

    // Soft Lilac Illumination
    scene.add(new THREE.AmbientLight(0xf7f3fa, 0.55));

    const lilacKey = new THREE.PointLight(0xe9d5ff, 2.3, 14);
    lilacKey.position.set(3.2, 2.5, 3.6);
    scene.add(lilacKey);

    const orchidFill = new THREE.PointLight(0xc084fc, 2.0, 14);
    orchidFill.position.set(-3.2, -2.2, 2.8);
    scene.add(orchidFill);

    const roseRim = new THREE.PointLight(0xf3d5e8, 1.4, 12);
    roseRim.position.set(0.5, -2.8, -2.2);
    scene.add(roseRim);

    const formsGroup = new THREE.Group();
    scene.add(formsGroup);

    // Translucent Glass-like Lilac Crystal Form
    const crystalGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8b4fe,
      emissive: 0x3b1764,
      emissiveIntensity: 0.45,
      roughness: 0.16,
      metalness: 0.12,
      transparent: true,
      opacity: 0.62,
      flatShading: true,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    formsGroup.add(crystalMesh);

    // Soft Outer Lilac Wireframe Prism
    const cageGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xe9d5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    formsGroup.add(cageMesh);

    // Soft Floating Lilac Particles
    const particleCount = 115;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const lilacHexes = [0xf7f3fa, 0xe9d5ff, 0xd8b4fe, 0xc084fc, 0xf3d5e8];
    const colorHelper = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      colorHelper.setHex(lilacHexes[i % lilacHexes.length]);
      colors[i * 3] = colorHelper.r;
      colors[i * 3 + 1] = colorHelper.g;
      colors[i * 3 + 2] = colorHelper.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      sizeAttenuation: true,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    function updateSize() {
      const w = heroWrapper.clientWidth;
      const h = heroWrapper.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    updateSize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateSize).observe(heroWrapper);
    } else {
      window.addEventListener("resize", updateSize);
    }

    let targetTiltX = 0;
    let targetTiltY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        if (isDragging || isReducedMotion) return;
        const nx = (event.clientX / window.innerWidth) * 2 - 1;
        const ny = (event.clientY / window.innerHeight) * 2 - 1;
        targetTiltY = nx * 0.28;
        targetTiltX = ny * 0.2;
      },
      { passive: true }
    );

    canvas.addEventListener("pointerdown", (event) => {
      if (isReducedMotion) return;
      isDragging = true;
      prevX = event.clientX;
      prevY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!isDragging || isReducedMotion) return;
      const dx = event.clientX - prevX;
      const dy = event.clientY - prevY;
      prevX = event.clientX;
      prevY = event.clientY;
      velY = dx * 0.007;
      velX = dy * 0.007;
      formsGroup.rotation.y += velY;
      formsGroup.rotation.x += velX;
    });

    function stopDrag(event) {
      if (!isDragging) return;
      isDragging = false;
      if (event && typeof event.pointerId === "number") {
        try {
          canvas.releasePointerCapture(event.pointerId);
        } catch (_err) {
          // Ignore if already released
        }
      }
    }

    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);

    const clock = new THREE.Clock();

    function renderHero() {
      if (isReducedMotion) {
        heroAnimationId = null;
        return;
      }

      const t = clock.getElapsedTime();

      if (!isDragging) {
        formsGroup.rotation.y += 0.0026;
        formsGroup.rotation.x += 0.0009;
        crystalMesh.rotation.y -= 0.0032;
        particleCloud.rotation.y -= 0.0012;
        particleCloud.position.y = Math.sin(t * 0.7) * 0.06;

        formsGroup.rotation.y += velY;
        formsGroup.rotation.x += velX;
        velX *= 0.92;
        velY *= 0.92;

        formsGroup.rotation.x += (targetTiltX - formsGroup.rotation.x) * 0.015;
        formsGroup.rotation.z += (-targetTiltY * 0.4 - formsGroup.rotation.z) * 0.018;
      }

      renderer.render(scene, camera);
      heroAnimationId = window.requestAnimationFrame(renderHero);
    }

    if (!isReducedMotion) {
      heroAnimationId = window.requestAnimationFrame(renderHero);
    }

    return {
      restart() {
        if (heroAnimationId !== null) {
          window.cancelAnimationFrame(heroAnimationId);
          heroAnimationId = null;
        }
        if (!isReducedMotion) {
          updateSize();
          heroAnimationId = window.requestAnimationFrame(renderHero);
        }
      },
    };
  }

  /* ------------------------------------------------------------------------
     7. Initialize & Wire Motion Toggle
     ------------------------------------------------------------------------ */
  const bgController = initLilacBackground();
  const heroController = initHero3D();
  syncMotionState();

  if (motionToggleBtn) {
    motionToggleBtn.addEventListener("click", () => {
      isReducedMotion = !isReducedMotion;
      syncMotionState();
      if (bgController) bgController.restart();
      if (heroController) heroController.restart();
    });
  }

  motionQuery.addEventListener("change", (event) => {
    isReducedMotion = event.matches;
    syncMotionState();
    if (bgController) bgController.restart();
    if (heroController) heroController.restart();
  });
})();
