(function($) {
  "use strict";

  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("menu");
  var close = document.getElementById("menu-close");

  // Mobile menu toggle
  if (toggle && menu) {
    toggle.addEventListener("click", function(e) {
      menu.classList.toggle("open");
    });
  }

  if (close && menu) {
    close.addEventListener("click", function(e) {
      menu.classList.remove("open");
    });
  }

  // Close menu after clicking a link on smaller screens
  $(window).on("resize", function() {
    if ($(window).width() < 991) {
      $(".main-menu a").on("click", function() {
        if (menu) menu.classList.remove("open");
      });
    }
  });

  // =============================================================
  // Typing Effect in Hero
  // =============================================================
  var typedElement = document.getElementById("typedText");
  var roles = [
    "Full Stack Web Developer",
    "Backend Engineer",
    "Frontend Developer",
    "Problem Solver"
  ];
  var roleIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function type() {
    if (!typedElement) return;
    var current = roles[roleIndex];

    if (!deleting) {
      typedElement.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 70);
    } else {
      typedElement.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 35);
    }
  }

  if (typedElement) {
    setTimeout(type, 600);
  }

  // =============================================================
  // Scroll Reveal
  // =============================================================
  var revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function(entries, observer) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var delay = entry.target.getAttribute("data-delay");
            if (delay) {
              entry.target.style.transitionDelay = (parseInt(delay) * 0.1) + "s";
            }
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function(el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function(el) {
      el.classList.add("revealed");
    });
  }

  // =============================================================
  // Scroll Progress Bar
  // =============================================================
  var progressBar = document.getElementById("scrollProgress");

  function updateProgress() {
    if (!progressBar) return;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    var scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = scrolled + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // =============================================================
  // Project Screenshot Lightbox
  // =============================================================
  var lightbox = document.getElementById("projectLightbox");

  if (lightbox) {
    var lightboxImage = lightbox.querySelector(".project-lightbox-image");
    var lightboxCaption = lightbox.querySelector(".project-lightbox-caption");
    var lightboxCounter = lightbox.querySelector(".project-lightbox-counter");
    var lightboxClose = lightbox.querySelector(".project-lightbox-close");
    var lightboxPrev = lightbox.querySelector(".project-lightbox-prev");
    var lightboxNext = lightbox.querySelector(".project-lightbox-next");
    var lightboxAlbum = [];
    var lightboxIndex = 0;
    var lastFocused = null;

    function renderLightboxSlide() {
      var item = lightboxAlbum[lightboxIndex];
      if (!item) return;

      lightboxImage.src = item.src;
      lightboxImage.alt = item.alt;
      lightboxCaption.textContent = item.caption;
      lightboxCounter.textContent = (lightboxIndex + 1) + " / " + lightboxAlbum.length;
      lightboxPrev.hidden = lightboxAlbum.length < 2;
      lightboxNext.hidden = lightboxAlbum.length < 2;
    }

    function openLightbox(buttons, index) {
      lightboxAlbum = buttons.map(function(btn) {
        var img = btn.querySelector("img");
        return {
          src: btn.getAttribute("data-src") || (img ? img.src : ""),
          alt: img ? img.alt : "",
          caption: btn.getAttribute("data-caption") || ""
        };
      });
      lightboxIndex = index;
      lastFocused = document.activeElement;
      renderLightboxSlide();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      lightboxImage.src = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function stepLightbox(direction) {
      if (lightboxAlbum.length < 2) return;
      lightboxIndex = (lightboxIndex + direction + lightboxAlbum.length) % lightboxAlbum.length;
      renderLightboxSlide();
    }

    document.querySelectorAll(".project-gallery").forEach(function(gallery) {
      var shots = Array.prototype.slice.call(gallery.querySelectorAll(".project-shot"));
      shots.forEach(function(shot, index) {
        shot.addEventListener("click", function() {
          openLightbox(shots, index);
        });
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", function() {
      stepLightbox(-1);
    });
    lightboxNext.addEventListener("click", function() {
      stepLightbox(1);
    });
    lightbox.addEventListener("click", function(event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function(event) {
      if (!lightbox.classList.contains("open")) return;

      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      }
    });
  }

  // =============================================================
  // Staggered hover lift for service items (extra polish)
  // =============================================================
  $(".hover").mouseleave(function() {
    $(this).removeClass("hover");
  });
})(jQuery);
