// GenKiddo HTML-only - Animations

// ========== SCROLL REVEAL ==========
(function() {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(function(el) { observer.observe(el); });
})();

// ========== FLOATING ANIMATIONS ==========
// Elements with class 'float-anim' get a gentle up/down animation
(function() {
  var els = document.querySelectorAll('.float-anim');
  els.forEach(function(el) {
    var duration = parseFloat(el.getAttribute('data-duration')) || 3;
    var distance = parseFloat(el.getAttribute('data-distance')) || 10;
    var startY = 0;
    var goingUp = true;

    function animate() {
      var step = distance / (duration * 60);
      if (goingUp) {
        startY -= step;
        if (startY <= -distance) goingUp = false;
      } else {
        startY += step;
        if (startY >= 0) goingUp = true;
      }
      el.style.transform = 'translateY(' + startY + 'px)';
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
})();

// ========== ORBIT ANIMATION ==========
(function() {
  var els = document.querySelectorAll('.orbit-anim');
  els.forEach(function(el) {
    var radius = parseFloat(el.getAttribute('data-radius')) || 16;
    var speed = parseFloat(el.getAttribute('data-speed')) || 10000;
    var startTime = performance.now();

    function animate(time) {
      var angle = ((time - startTime) / speed) * 2 * Math.PI;
      var x = Math.cos(angle) * radius;
      var y = Math.sin(angle) * radius;
      el.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
})();

// ========== PARALLAX ROTATE ==========
(function() {
  var els = document.querySelectorAll('.rotate-anim');
  els.forEach(function(el) {
    var speed = parseFloat(el.getAttribute('data-speed')) || 20000;
    var angle = 0;

    function animate() {
      angle += 0.02;
      el.style.transform = 'rotate(' + (Math.sin(angle) * 90) + 'deg)';
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
})();

// ========== INFINITE ROTATE ==========
(function() {
  var els = document.querySelectorAll('.spin-slow');
  els.forEach(function(el) {
    var angle = 0;

    function animate() {
      angle += 0.3;
      el.style.transform = 'rotate(' + angle + 'deg)';
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
})();

// ========== STAGGERED CHILDREN ==========
(function() {
  document.querySelectorAll('.stagger-children').forEach(function(parent) {
    var children = parent.children;
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          Array.from(children).forEach(function(child, i) {
            child.style.opacity = '0';
            child.style.transform = 'translateY(28px)';
            setTimeout(function() {
              child.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, i * 120);
          });
          observer.unobserve(parent);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(parent);
  });
})();
