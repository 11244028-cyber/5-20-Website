/**
 * Tzu Chi University Showcase Website - Interactive JavaScript
 * Includes: Theme Toggle, ScrollSpy, Scroll Reveal, Tabs, Filters, Lightbox, and Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Toast Notification System
  // ==========================================
  const toastContainer = document.getElementById('toast-container');
  
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'warning') iconClass = 'fa-triangle-exclamation';
    
    toast.innerHTML = `
      <i class="fa-solid ${iconClass} toast-icon"></i>
      <span class="toast-text">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger slide-in reflow
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      // Wait for slide-out animation to complete
      toast.addEventListener('transitionend', () => {
        toast.remove();
      });
    }, 4000);
  }


  // ==========================================
  // 2. Dark/Light Theme Switcher
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = themeToggleBtn.querySelector('i');
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.body.classList.add('dark-theme');
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    document.body.classList.remove('dark-theme');
    themeIcon.className = 'fa-solid fa-moon';
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    
    if (isDark) {
      themeIcon.className = 'fa-solid fa-sun';
      localStorage.setItem('theme', 'dark');
      showToast('已切換為深色模式，保護眼睛。', 'info');
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      localStorage.setItem('theme', 'light');
      showToast('已切換為淺色模式。', 'info');
    }
  });


  // ==========================================
  // 3. Mobile Navigation Menu
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenuList = document.getElementById('nav-menu-list');
  const mobileToggleIcon = mobileMenuBtn.querySelector('i');
  
  mobileMenuBtn.addEventListener('click', () => {
    navMenuList.classList.toggle('mobile-active');
    
    if (navMenuList.classList.contains('mobile-active')) {
      mobileToggleIcon.className = 'fa-solid fa-xmark';
      mobileMenuBtn.setAttribute('aria-label', '關閉導覽選單');
    } else {
      mobileToggleIcon.className = 'fa-solid fa-bars';
      mobileMenuBtn.setAttribute('aria-label', '開啟導覽選單');
    }
  });

  // Close mobile menu when clicking on nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenuList.classList.contains('mobile-active')) {
        navMenuList.classList.remove('mobile-active');
        mobileToggleIcon.className = 'fa-solid fa-bars';
        mobileMenuBtn.setAttribute('aria-label', '開啟導覽選單');
      }
    });
  });


  // ==========================================
  // 4. Navbar Scroll Effect & ScrollSpy
  // ==========================================
  const header = document.getElementById('site-header');
  const sections = document.querySelectorAll('section, main > section');
  
  window.addEventListener('scroll', () => {
    // Add box shadow and reduce padding on scroll
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link toggle
    let currentSectionId = 'hero';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });


  // ==========================================
  // 5. Scroll Reveal Animation
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Animates only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // ==========================================
  // 6. Interactive Academics College Details
  // ==========================================
  const collegeExploreButtons = document.querySelectorAll('.college-btn');
  
  collegeExploreButtons.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const collegeTitle = btn.closest('.college-info').querySelector('h3').textContent;
      showToast(`正在加載${collegeTitle}學系細節...目前為靜態展示模式。`, 'info');
    });
  });


  // ==========================================
  // 7. Features Tabs Switching
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTabId = button.getAttribute('data-tab');
      
      // Deactivate all buttons & panes
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));
      
      // Activate clicked button & corresponding pane
      button.classList.add('active');
      document.getElementById(targetTabId).classList.add('active');
    });
  });


  // ==========================================
  // 8. Gallery Filters
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filterValue = button.getAttribute('data-filter');
      
      // Toggle active state in buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Filter gallery elements
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          // Fade in animation
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          // Hide after fade out finishes
          setTimeout(() => {
            item.style.display = 'none';
          }, 350);
        }
      });
    });
  });


  // ==========================================
  // 9. Gallery Lightbox Modal
  // ==========================================
  const lightbox = document.getElementById('lightbox');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxMediaContainer = document.getElementById('lightbox-media-container');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  
  galleryItems.forEach(item => {
    const wrapper = item.querySelector('.gallery-img-wrapper');
    wrapper.addEventListener('click', () => {
      const placeholder = wrapper.querySelector('.gallery-placeholder');
      const title = wrapper.querySelector('h4').textContent;
      const desc = wrapper.querySelector('p').textContent;
      
      // Clone placeholder visual for the lightbox
      const mediaClone = placeholder.cloneNode(true);
      lightboxMediaContainer.innerHTML = '';
      lightboxMediaContainer.appendChild(mediaClone);
      
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;
      
      // Show Lightbox
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Stop scrolling behind modal
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  
  // Close lightbox on clicking dark overlay
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Close on ESC key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });


  // ==========================================
  // 10. Contact Form Validation & Submission
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('btn-form-submit');
  const submitBtnText = submitBtn.querySelector('span');
  
  // Validation Rules
  const inputs = {
    name: {
      el: document.getElementById('user-name'),
      errorEl: document.getElementById('name-error'),
      validate: (val) => val.trim().length > 0
    },
    email: {
      el: document.getElementById('user-email'),
      errorEl: document.getElementById('email-error'),
      validate: (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(val.trim());
      }
    },
    message: {
      el: document.getElementById('user-message'),
      errorEl: document.getElementById('message-error'),
      validate: (val) => val.trim().length > 0
    }
  };

  // Realtime single input validation on blur/input
  Object.keys(inputs).forEach(key => {
    const input = inputs[key];
    const triggerValidation = () => {
      const isValid = input.validate(input.el.value);
      if (isValid) {
        input.el.closest('.form-group').classList.remove('invalid');
      } else {
        input.el.closest('.form-group').classList.add('invalid');
      }
    };
    
    input.el.addEventListener('blur', triggerValidation);
    input.el.addEventListener('input', () => {
      if (input.el.closest('.form-group').classList.contains('invalid')) {
        triggerValidation();
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    
    // Validate all inputs before submitting
    Object.keys(inputs).forEach(key => {
      const input = inputs[key];
      const isValid = input.validate(input.el.value);
      if (!isValid) {
        input.el.closest('.form-group').classList.add('invalid');
        isFormValid = false;
      } else {
        input.el.closest('.form-group').classList.remove('invalid');
      }
    });
    
    if (isFormValid) {
      // Simulate form submission
      submitBtn.disabled = true;
      submitBtnText.textContent = '傳送中...';
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>傳送中...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      
      setTimeout(() => {
        showToast('訊息送出成功！我們將儘快聯絡您。', 'success');
        contactForm.reset();
        
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>送出訊息</span> <i class="fa-solid fa-paper-plane"></i>`;
      }, 1500);
    } else {
      showToast('請確認表單欄位是否填寫正確！', 'warning');
    }
  });

});
