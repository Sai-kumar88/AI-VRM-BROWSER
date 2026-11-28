/* ==========================================================================
   VAPS AI-VRM DIGITAL CAMPUS BROCHURE JAVASCRIPT
   Interactive Behaviors, Lightbox, Filter, Form Handling & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAnimatedHero();
  initErpDashboardStream();
  initPersonaTabs();
  initPageTabs();
  initHeaderScroll();
  initMobileDrawer();
  initSmoothScroll();
  initStatsCounter();
  initModuleFiltering();
  initSolutionsCarousel();
  initLegacyCarousel();
  initEliteCarousel();
  initTrustCarousel();
  initLightboxModal();
  initDemoModal();
  initForms();
});

/* 0. Animated First Page Hero Poster 3D Tilt & Video Autoplay */
function initAnimatedHero() {
  const stage = document.getElementById('poster-tilt-stage');
  const section = document.getElementById('hero-animated');
  const heroVideo = document.getElementById('hero-video-player');

  if (heroVideo) {
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy handled; poster remains visible
      });
    }
  }

  // Only apply mouse 3D tilt on fine-pointer desktop devices
  const supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!stage || !section || !supportsHover) return;

  section.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / (rect.height / 2)) * 8;
    const rotY = (x / (rect.width / 2)) * 8;

    stage.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  });

  section.addEventListener('mouseleave', () => {
    stage.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    stage.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
  });

  section.addEventListener('mouseenter', () => {
    stage.style.transition = 'transform 0.1s ease-out';
  });
}

/* 1. Header Sticky & Scroll Effect */
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* 2. Mobile Drawer Navigation */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const mobileDemoBtn = document.getElementById('mobile-demo-btn');

  if (!drawer || !toggleBtn) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  if (mobileDemoBtn) {
    mobileDemoBtn.addEventListener('click', () => {
      closeDrawer();
      openDemoModal();
    });
  }

  // Close when clicking outside on touch devices
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('open') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeDrawer();
    }
  });
}

/* 3. Smooth Scroll & Active Navigation Link Spy */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  // Scrollspy observer
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(sec => observer.observe(sec));
  }
}

/* 4. Animated Number Counters */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  let animated = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const targetStr = stat.getAttribute('data-target');
      if (!targetStr) return;

      const target = parseInt(targetStr, 10);
      const isMillion = target >= 1000000;
      const isPercent = target === 100;
      let start = 0;
      const duration = 1800;
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          clearInterval(timer);
          if (isMillion) {
            stat.textContent = '1M+';
          } else if (isPercent) {
            stat.textContent = '100%';
          } else {
            stat.textContent = target.toLocaleString() + '+';
          }
        } else {
          if (isMillion) {
            stat.textContent = (start / 1000000).toFixed(1) + 'M+';
          } else if (isPercent) {
            stat.textContent = Math.floor(start) + '%';
          } else {
            stat.textContent = Math.floor(start).toLocaleString() + '+';
          }
        }
      }, stepTime);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.2 });

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) observer.observe(statsBar);
}

/* 5. Modules Interactive Filter Tabs */
function initModuleFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const moduleCards = document.querySelectorAll('.module-card');

  if (filterBtns.length === 0 || moduleCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      moduleCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

function initSolutionsCarousel() {
  const carousel = document.getElementById('solutions-carousel');
  const track = document.getElementById('solutions-carousel-track');
  const slides = track ? Array.from(track.querySelectorAll('.solution-card')) : [];
  const pagination = document.getElementById('solutions-pagination');
  const status = document.getElementById('solutions-carousel-status');
  const previousButton = document.getElementById('solutions-previous');
  const nextButton = document.getElementById('solutions-next');

  if (!carousel || !track || !pagination || !status || slides.length === 0) return;

  let currentIndex = 0;
  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    const title = slide.getAttribute('aria-label') || `Module ${index + 1}`;
    dot.type = 'button';
    dot.className = 'solutions-carousel-dot';
    dot.setAttribute('aria-label', `Show ${title}`);
    dot.addEventListener('click', () => showSlide(index));
    pagination.appendChild(dot);
    return dot;
  });

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === currentIndex;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      dots[slideIndex].classList.toggle('active', active);
      dots[slideIndex].setAttribute('aria-current', active ? 'true' : 'false');
    });
    status.textContent = `${currentIndex + 1} / ${slides.length}`;
  }

  if (previousButton) previousButton.addEventListener('click', () => showSlide(currentIndex - 1));
  if (nextButton) nextButton.addEventListener('click', () => showSlide(currentIndex + 1));

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(currentIndex + 1);
    }
  });

  let touchStartX = 0;
  carousel.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  carousel.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(distance) >= 48) showSlide(currentIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  showSlide(0);
}

/* 6. Legacy Institutions & Patrons Pure Image Carousel */
function initLegacyCarousel() {
  const track = document.getElementById('legacy-slider-track');
  const slides = document.querySelectorAll('#legacy-slider-track .pure-slide');
  const prevBtn = document.getElementById('legacy-prev-btn');
  const nextBtn = document.getElementById('legacy-next-btn');
  const autoplayBtn = document.getElementById('legacy-autoplay-btn');
  const dots = document.querySelectorAll('#legacy-dots-wrap .carousel-dot');
  const currentNum = document.getElementById('legacy-current-num');
  const totalNum = document.getElementById('legacy-total-num');
  const viewport = document.getElementById('legacy-slider-viewport');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoplayInterval = null;
  let isAutoplay = true;

  // Set total number
  if (totalNum) {
    totalNum.textContent = totalSlides.toString();
  }

  const updateSlide = (newIndex) => {
    // Handle wrap-around
    if (newIndex < 0) {
      currentIndex = totalSlides - 1;
    } else if (newIndex >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = newIndex;
    }

    // Slide track
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update active slide class
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update dots
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Update counter
    if (currentNum) {
      currentNum.textContent = (currentIndex + 1).toString();
    }
  };

  // Autoplay handler
  const startAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 4500);
    if (autoplayBtn) {
      autoplayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    }
    isAutoplay = true;
  };

  const stopAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = null;
    if (autoplayBtn) {
      autoplayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
    isAutoplay = false;
  };

  const resetAutoplay = () => {
    if (isAutoplay) {
      startAutoplay();
    }
  };

  // Next and Previous Arrow Buttons (Side-by-side with images)
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  // Toggle autoplay button if present
  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (isAutoplay) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  // Dots click navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      updateSlide(idx);
      resetAutoplay();
    });
  });

  // Pause on hover
  if (viewport) {
    viewport.addEventListener('mouseenter', () => {
      if (autoplayInterval) clearInterval(autoplayInterval);
    });

    viewport.addEventListener('mouseleave', () => {
      if (isAutoplay) startAutoplay();
    });

    // Touch Swipe Gesture Support
    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
      const threshold = 40;
      if (touchEndX < touchStartX - threshold) {
        // Swiped Left -> Show Next
        updateSlide(currentIndex + 1);
        resetAutoplay();
      } else if (touchEndX > touchStartX + threshold) {
        // Swiped Right -> Show Prev
        updateSlide(currentIndex - 1);
        resetAutoplay();
      }
    };
  }

  // Keyboard Arrow Navigation when section is active/focused
  window.addEventListener('keydown', (e) => {
    const legacySec = document.getElementById('legacy');
    if (!legacySec) return;
    const rect = legacySec.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;

    if (inView) {
      if (e.key === 'ArrowRight') {
        updateSlide(currentIndex + 1);
        resetAutoplay();
      } else if (e.key === 'ArrowLeft') {
        updateSlide(currentIndex - 1);
        resetAutoplay();
      }
    }
  });

  // Initialize
  updateSlide(0);
  startAutoplay();
}
/* 7. Lightbox Modal for Poster and Image Zoom */
function initLightboxModal() {
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const backdrop = document.getElementById('lightbox-backdrop');
  const imageWrapper = lightbox ? lightbox.querySelector('.lightbox-img-wrapper') : null;
  const zoomInButton = document.getElementById('lightbox-zoom-in');
  const zoomOutButton = document.getElementById('lightbox-zoom-out');
  const zoomResetButton = document.getElementById('lightbox-zoom-reset');

  if (!lightbox || !lightboxImg) return;

  let zoomLevel = 1;
  let pinchStartDistance = 0;
  let pinchStartZoom = 1;
  let touchStartX = 0;
  let touchStartY = 0;
  let scrollStartLeft = 0;
  let scrollStartTop = 0;
  const updateZoom = (nextZoom) => {
    zoomLevel = Math.min(4, Math.max(1, nextZoom));
    if (imageWrapper && lightboxImg.naturalWidth && lightboxImg.naturalHeight) {
      const availableWidth = Math.max(1, imageWrapper.clientWidth - 16);
      const availableHeight = Math.max(1, window.innerHeight * 0.84 - 64);
      const fitScale = Math.min(
        1,
        availableWidth / lightboxImg.naturalWidth,
        availableHeight / lightboxImg.naturalHeight
      );
      lightboxImg.style.width = `${lightboxImg.naturalWidth * fitScale * zoomLevel}px`;
      lightboxImg.style.height = `${lightboxImg.naturalHeight * fitScale * zoomLevel}px`;
    }
    lightboxImg.classList.toggle('zoomed', zoomLevel > 1);
    if (zoomResetButton) zoomResetButton.textContent = `${Math.round(zoomLevel * 100)}%`;
  };

  window.openLightbox = (src, title) => {
    updateZoom(1);
    lightboxImg.onload = () => updateZoom(zoomLevel);
    lightboxImg.src = src;
    if (lightboxTitle) lightboxTitle.textContent = title || 'Image Preview';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  window.closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 200);
  };
  const closeLightbox = window.closeLightbox;
  const openLightbox = window.openLightbox;

  if (zoomInButton) zoomInButton.addEventListener('click', () => updateZoom(zoomLevel + 0.5));
  if (zoomOutButton) zoomOutButton.addEventListener('click', () => updateZoom(zoomLevel - 0.5));
  if (zoomResetButton) zoomResetButton.addEventListener('click', () => updateZoom(1));
  lightboxImg.addEventListener('click', () => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    updateZoom(zoomLevel > 1 ? 1 : 2);
  });

  if (imageWrapper) {
    imageWrapper.addEventListener('touchstart', (event) => {
      if (event.touches.length === 2) {
        pinchStartDistance = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
        pinchStartZoom = zoomLevel;
      } else if (event.touches.length === 1 && zoomLevel > 1) {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        scrollStartLeft = imageWrapper.scrollLeft;
        scrollStartTop = imageWrapper.scrollTop;
      }
    }, { passive: true });

    imageWrapper.addEventListener('touchmove', (event) => {
      if (event.touches.length === 2 && pinchStartDistance) {
        event.preventDefault();
        const currentDistance = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
        updateZoom(pinchStartZoom * currentDistance / pinchStartDistance);
      } else if (event.touches.length === 1 && zoomLevel > 1) {
        event.preventDefault();
        imageWrapper.scrollLeft = scrollStartLeft + touchStartX - event.touches[0].clientX;
        imageWrapper.scrollTop = scrollStartTop + touchStartY - event.touches[0].clientY;
      }
    }, { passive: false });

    imageWrapper.addEventListener('touchend', (event) => {
      if (event.touches.length < 2) pinchStartDistance = 0;
    }, { passive: true });
  }

  // Attach to poster buttons
  document.querySelectorAll('.view-poster-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const imgPath = btn.getAttribute('data-img');
      const title = btn.getAttribute('data-title');
      openLightbox(imgPath, title);
    });
  });

  // Attach to any element with data-zoom
  document.querySelectorAll('[data-zoom]').forEach(item => {
    item.addEventListener('click', () => {
      const imgPath = item.getAttribute('data-zoom');
      const altTitle = item.getAttribute('alt') || 'High Resolution View';
      openLightbox(imgPath, altTitle);
    });
  });

  // Hero card preview button
  const previewPkgBtn = document.getElementById('preview-package-btn');
  if (previewPkgBtn) {
    previewPkgBtn.addEventListener('click', () => {
      openLightbox('images/vaps_elite_package.jpg', 'VAPS Boot Elite Plus Package Poster');
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* 7. Institutional AI Demo Modal */
function initDemoModal() {
  const modal = document.getElementById('demo-modal');
  const backdrop = document.getElementById('demo-modal-backdrop');
  const closeBtn = document.getElementById('demo-modal-close');
  const triggerBtns = [
    document.getElementById('open-demo-modal-btn'),
    document.getElementById('mobile-demo-btn'),
    document.getElementById('hero-demo-trigger')
  ];

  if (!modal) return;

  const demoTitle = modal.querySelector('.modal-title-group h3');
  const demoDescription = modal.querySelector('.modal-title-group p');
  const topicInput = document.getElementById('pop-topic');

  window.openDemoModal = (preselectedPackage, topic) => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (topicInput) topicInput.value = topic || '';
    if (demoTitle) demoTitle.textContent = topic ? `Explore ${topic}` : 'Interested in Demo';
    if (demoDescription) {
      demoDescription.textContent = topic
        ? `Leave your contact details to learn more about ${topic}.`
        : 'Please enter your contact details to schedule your demo.';
    }

    if (preselectedPackage) {
      const focusSelect = document.getElementById('pop-focus');
      if (focusSelect) {
        if (preselectedPackage.includes('Elite')) {
          focusSelect.value = 'elite-boot';
        } else if (preselectedPackage.includes('Delite')) {
          focusSelect.value = 'saas-cloud';
        }
      }
    }
  };

  const closeDemoModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  triggerBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDemoModal();
    });
  });

  document.querySelectorAll('.btn-header-demo, .open-demo-modal-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDemoModal();
    });
  });

  // Package select buttons
  document.querySelectorAll('.select-pkg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkgName = btn.getAttribute('data-package');
      openDemoModal(pkgName);
    });
  });

  document.querySelectorAll('[data-demo-topic]').forEach(btn => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openDemoModal(null, btn.getAttribute('data-demo-topic'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDemoModal);
  if (backdrop) backdrop.addEventListener('click', closeDemoModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeDemoModal();
    }
  });

  // Quick Brochure button scroll/trigger
  const viewBrochureBtn = document.getElementById('view-brochure-btn');
  if (viewBrochureBtn) {
    viewBrochureBtn.addEventListener('click', () => {
      const target = document.getElementById('brochure');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/* 8. Forms & Inquiry Validation */
function initForms() {
  // 1. Popup Demo Form
  const popupForm = document.getElementById('popup-demo-form');
  const modalSuccess = document.getElementById('modal-success-state');

  if (popupForm) {
    popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pop-name')?.value || 'Valued Visitor';
      const phone = document.getElementById('pop-phone')?.value || '';
      const topic = document.getElementById('pop-topic')?.value || '';

      popupForm.style.display = 'none';
      if (modalSuccess) modalSuccess.classList.remove('hidden');

      showToast(`Thank you, ${name}! ${topic ? `Your ${topic} request` : 'Your demo request'} has been submitted. We will call you at ${phone}.`);

      setTimeout(() => {
        popupForm.reset();
        const demoModal = document.getElementById('demo-modal');
        const demoTitle = demoModal?.querySelector('.modal-title-group h3');
        const demoDescription = demoModal?.querySelector('.modal-title-group p');
        if (demoTitle) demoTitle.textContent = 'Interested in Demo';
        if (demoDescription) demoDescription.textContent = 'Please enter your contact details to schedule your demo.';
        popupForm.style.display = 'flex';
        if (modalSuccess) modalSuccess.classList.add('hidden');
        const modal = document.getElementById('demo-modal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
      }, 3000);
    });
  }

  // 2. Main In-Page Institutional Inquiry Form
  const inquiryForm = document.getElementById('institutional-inquiry-form');
  const formFeedback = document.getElementById('form-feedback-message');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const instName = document.getElementById('institution-name')?.value;
      const submitBtn = document.getElementById('submit-inquiry-btn');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
      }

      setTimeout(() => {
        inquiryForm.style.display = 'none';
        if (formFeedback) formFeedback.classList.remove('hidden');
        showToast(`Proposal request sent for ${instName}!`);

        setTimeout(() => {
          inquiryForm.reset();
          inquiryForm.style.display = 'flex';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Inquiry & Request Demo';
          }
          if (formFeedback) formFeedback.classList.add('hidden');
        }, 5000);
      }, 1000);
    });
  }
}

/* 9. Interactive Toast Notifications */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-cyan"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.4s, transform 0.4s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* 10. Multi-Page SPA Navigation Router */
function initPageTabs() {
  const switchPage = (pageName) => {
    if (!pageName) pageName = 'home';
    pageName = pageName.replace(/^#/, '').toLowerCase().trim();

    // Check if view exists
    const targetView = document.getElementById('view-' + pageName);
    if (!targetView) {
      pageName = 'home';
    }

    // Hide all views, activate target
    document.querySelectorAll('.app-page-view').forEach(v => {
      v.classList.remove('active');
    });
    const activeView = document.getElementById('view-' + pageName);
    if (activeView) {
      activeView.classList.add('active');
    }

    // Update active state on nav links & drawer links
    document.querySelectorAll('.page-tab-link').forEach(link => {
      const linkPage = link.getAttribute('data-page') || link.getAttribute('href')?.replace(/^#/, '');
      if (linkPage && linkPage.toLowerCase() === pageName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update URL hash without breaking history
    if (window.location.hash !== '#' + pageName) {
      history.pushState(null, '', '#' + pageName);
    }

    // Smooth scroll to top of page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Expose globally
  window.switchPage = switchPage;

  const scrollToHomeSection = (sectionId) => {
    const scroll = () => {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (!document.getElementById('view-home')?.classList.contains('active')) {
      switchPage('home');
      window.setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  document.querySelectorAll('a[href="#solutions"]').forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToHomeSection('solutions');
    });
  });

  document.querySelectorAll('a[href="#trusted"]').forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToHomeSection('trusted');
    });
  });

  // Click listeners on all elements with .page-tab-link
  document.querySelectorAll('.page-tab-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const page = link.getAttribute('data-page') || (href && href.startsWith('#') ? href.slice(1) : null);
      if (page) {
        e.preventDefault();
        switchPage(page);
      }
    });
  });

  // Handle AIVRM Brochure navigation links
  document.querySelectorAll('.brochure-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage('home');
      setTimeout(() => {
        const brochureSection = document.getElementById('brochure');
        if (brochureSection) {
          brochureSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      const mobileDrawer = document.getElementById('mobile-drawer');
      if (mobileDrawer) mobileDrawer.classList.remove('open');
    });
  });

  // Handle browser back/forward and hash changes
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    if (document.getElementById('view-' + hash.toLowerCase())) {
      switchPage(hash);
      return;
    }
    if (document.getElementById(hash)) {
      scrollToHomeSection(hash);
    }
  });

  // Initial load check from URL
  const currentHash = window.location.hash.replace(/^#/, '');
  if (currentHash && document.getElementById('view-' + currentHash.toLowerCase())) {
    switchPage(currentHash.toLowerCase());
  } else {
    switchPage('home');
  }
}

/* 11. Elite Package Pure Image Carousel (Side-by-Side Images & Arrows, NO COUNT) */
function initEliteCarousel() {
  const track = document.getElementById('elite-slider-track');
  const slides = document.querySelectorAll('.elite-slide');
  const prevBtn = document.getElementById('elite-prev-btn');
  const nextBtn = document.getElementById('elite-next-btn');
  const dots = document.querySelectorAll('#elite-dots-wrap .carousel-dot');
  const viewport = document.getElementById('elite-slider-viewport');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoplayInterval = null;
  let isAutoplay = true;

  const updateSlide = (newIndex) => {
    if (newIndex < 0) {
      currentIndex = totalSlides - 1;
    } else if (newIndex >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = newIndex;
    }

    // Move track horizontally
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Active slide class
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Active dot indicator (NO COUNT AS REQUESTED)
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

  };

  // Autoplay handler
  const startAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 4500);
    isAutoplay = true;
  };

  const stopAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = null;
    isAutoplay = false;
  };

  const resetAutoplay = () => {
    if (isAutoplay) startAutoplay();
  };

  // Arrow buttons (< and >)
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  // Dots click
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      updateSlide(idx);
      resetAutoplay();
    });
  });

  // Hover pause
  if (viewport) {
    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', resetAutoplay);

    // Touch swipe
    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 40) {
        updateSlide(currentIndex + 1);
        resetAutoplay();
      } else if (touchEndX > touchStartX + 40) {
        updateSlide(currentIndex - 1);
        resetAutoplay();
      }
    }, { passive: true });
  }

  // Keyboard navigation when elite view is active
  window.addEventListener('keydown', (e) => {
    const eliteView = document.getElementById('view-elite');
    if (!eliteView || !eliteView.classList.contains('active')) return;

    if (e.key === 'ArrowRight') {
      updateSlide(currentIndex + 1);
      resetAutoplay();
    } else if (e.key === 'ArrowLeft') {
      updateSlide(currentIndex - 1);
      resetAutoplay();
    }
  });

  updateSlide(0);
  startAutoplay();
}

/* 12. Trusted by Leading Institutions Pure Image Carousel (Slide-by-Slide, NO COUNT) */
function initTrustCarousel() {
  const track = document.getElementById('trust-slider-track');
  const slides = document.querySelectorAll('.trust-slide');
  const prevBtn = document.getElementById('trust-prev-btn');
  const nextBtn = document.getElementById('trust-next-btn');
  const dots = document.querySelectorAll('#trust-dots-wrap .carousel-dot');
  const viewport = document.getElementById('trust-slider-viewport');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoplayInterval = null;
  let isAutoplay = true;

  const syncViewportHeight = () => {
    const activeSlide = slides[currentIndex];
    if (!activeSlide || !viewport) return;

    const viewportStyle = getComputedStyle(viewport);
    const borderHeight =
      parseFloat(viewportStyle.borderTopWidth) + parseFloat(viewportStyle.borderBottomWidth);
    viewport.style.height = `${Math.ceil(activeSlide.offsetHeight + borderHeight)}px`;
  };

  const updateSlide = (newIndex) => {
    if (newIndex < 0) {
      currentIndex = totalSlides - 1;
    } else if (newIndex >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = newIndex;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    syncViewportHeight();
  };

  const startAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 5000);
    isAutoplay = true;
  };

  const stopAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = null;
    isAutoplay = false;
  };

  const resetAutoplay = () => {
    if (isAutoplay) startAutoplay();
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      updateSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'), 10);
      updateSlide(idx);
      resetAutoplay();
    });
  });

  if (viewport) {
    viewport.addEventListener('mouseenter', stopAutoplay);
    viewport.addEventListener('mouseleave', resetAutoplay);

    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 40) {
        updateSlide(currentIndex + 1);
        resetAutoplay();
      } else if (touchEndX > touchStartX + 40) {
        updateSlide(currentIndex - 1);
        resetAutoplay();
      }
    }, { passive: true });
  }

  updateSlide(0);
  slides.forEach((slide) => {
    const image = slide.querySelector('img');
    if (image) image.addEventListener('load', syncViewportHeight);
  });
  window.addEventListener('resize', syncViewportHeight);
  startAutoplay();
}

/* ==========================================================================
   13. Animated ERP Hero Controller (Live Clock, Streams & Interactions)
   ========================================================================== */
function initErpDashboardStream() {
  // 1. Live ERP Clock
  const clockEl = document.getElementById('erp-live-clock');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 2. Dynamic Real-Time Activity Stream Simulation
  const streamList = document.getElementById('erp-activity-stream');
  if (streamList) {
    const eventsPool = [
      { text: 'Online Fee Payment received: <strong>₹24,000 (Grade 7B)</strong> via UPI', color: 'bg-emerald' },
      { text: 'Smart Attendance: <strong>Class 11 Science (38 students)</strong> verified', color: 'bg-cyan' },
      { text: 'AI Copilot flagged: <strong>99.4% exam syllabus coverage</strong> for Term 2', color: 'bg-purple' },
      { text: 'Digital Library: <strong>14 e-Books reserved</strong> by students today', color: 'bg-amber' },
      { text: 'Transport GPS Alert: <strong>Bus #08 reached South Gate</strong> safely', color: 'bg-cyan' },
      { text: 'Staff Biometrics: <strong>98% faculty checked-in</strong> before 8:30 AM', color: 'bg-emerald' }
    ];

    let eventIdx = 0;
    setInterval(() => {
      const ev = eventsPool[eventIdx % eventsPool.length];
      eventIdx++;

      const item = document.createElement('div');
      item.className = 'stream-item';
      item.style.opacity = '0';
      item.style.transform = 'translateY(-10px)';
      item.style.transition = 'all 0.4s ease-out';
      item.innerHTML = `
        <span class="stream-bullet ${ev.color}"></span>
        <div class="stream-body">
          <span class="stream-text">${ev.text}</span>
          <span class="stream-stamp">Just now</span>
        </div>
      `;

      streamList.insertBefore(item, streamList.firstChild);
      setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, 50);

      // Keep only 4 most recent items
      if (streamList.children.length > 4) {
        streamList.removeChild(streamList.lastChild);
      }
    }, 7000);
  }
}

/* ==========================================================================
   14. Stakeholder Ecosystem Persona Switcher
   ========================================================================== */
function initPersonaTabs() {
  const tabBtns = document.querySelectorAll('.persona-tab-btn');
  const cardViews = document.querySelectorAll('.persona-card-view');

  if (tabBtns.length === 0 || cardViews.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPersona = btn.getAttribute('data-persona');

      // Set active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Set active card view
      cardViews.forEach(view => {
        view.classList.remove('active');
      });

      const activeView = document.getElementById('persona-view-' + targetPersona);
      if (activeView) {
        activeView.classList.add('active');
      }
    });
  });
}
