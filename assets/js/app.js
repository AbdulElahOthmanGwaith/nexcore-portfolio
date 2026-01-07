/**
 * NexCore Innovations - Main Application JavaScript
 * Complete Portfolio & Showcase Platform
 */

// ============================================
// Application State
// ============================================
const AppState = {
  currentLang: 'en',
  currentTheme: 'light',
  currentFilter: 'all',
  isMenuOpen: false,
  isLightboxOpen: false,
  currentProject: null,
  scrollPosition: 0,
  lastScrollTop: 0,
  autoSaveInterval: null,
  backupInterval: null
};

// ============================================
// DOM Elements Cache
// ============================================
const DOM = {
  body: document.body,
  html: document.documentElement,
  header: document.querySelector('.header'),
  mobileMenu: document.querySelector('.mobile-menu'),
  mobileMenuBtn: document.querySelector('.mobile-menu-btn'),
  themeToggle: document.querySelector('.theme-toggle'),
  langToggle: document.querySelector('.lang-toggle'),
  lightbox: document.querySelector('.lightbox'),
  toastContainer: document.querySelector('.toast-container'),
  sections: document.querySelectorAll('.section')
};

// ============================================
// Initialize Application
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  initializeLanguage();
  initializeNavigation();
  initializePortfolio();
  initializeGallery();
  initializeFAQ();
  initializeContactForm();
  initializeAnimations();
  initializeAutoSave();
  initializeBackup();
  loadProjects();
  updateContent();
});

/**
 * Theme Management
 */
function initializeTheme() {
  // Check for saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (systemPrefersDark) {
    setTheme('dark');
  } else {
    setTheme('light');
  }
  
  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}

function setTheme(theme) {
  AppState.currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  // Update theme icon
  updateThemeIcon(theme);
  
  // Show toast notification
  showToast(
    theme === 'dark' ? getTranslation('Dark Mode Activated') : getTranslation('Light Mode Activated'),
    'success'
  );
}

function toggleTheme() {
  const newTheme = AppState.currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function updateThemeIcon(theme) {
  const themeIcon = document.querySelector('.theme-toggle .icon-' + (theme === 'dark' ? 'sun' : 'moon'));
  if (themeIcon) {
    themeIcon.style.opacity = '1';
    const otherIcon = document.querySelector('.theme-toggle .icon-' + (theme === 'dark' ? 'moon' : 'sun'));
    if (otherIcon) {
      otherIcon.style.opacity = '0';
    }
  }
}

/**
 * Language Management
 */
async function initializeLanguage() {
  // Check for saved language preference
  const savedLang = localStorage.getItem('language');
  const browserLang = navigator.language.split('-')[0];
  
  if (savedLang && ['en', 'ar'].includes(savedLang)) {
    AppState.currentLang = savedLang;
  } else if (['en', 'ar'].includes(browserLang)) {
    AppState.currentLang = browserLang;
  } else {
    AppState.currentLang = 'en';
  }
  
  await loadTranslations();
  setLanguage(AppState.currentLang);
}

async function loadTranslations() {
  try {
    const response = await fetch('data/translations.json');
    window.translations = await response.json();
  } catch (error) {
    console.error('Error loading translations:', error);
    showToast('Error loading translations', 'error');
  }
}

function setLanguage(lang) {
  AppState.currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('language', lang);
  
  // Update content
  updateContent();
  
  // Update language button
  updateLangButton(lang);
  
  // Show toast
  showToast(
    lang === 'ar' ? 'العربية مفعلة' : 'English activated',
    'success'
  );
}

function updateLangButton(lang) {
  const langBtn = document.querySelector('.lang-toggle');
  if (langBtn) {
    langBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
      <span>${lang.toUpperCase()}</span>
    `;
  }
}

function toggleLanguage() {
  const newLang = AppState.currentLang === 'en' ? 'ar' : 'en';
  setLanguage(newLang);
}

/**
 * Translation Helper
 */
function getTranslation(key, lang = AppState.currentLang) {
  if (!window.translations) return key;
  
  const keys = key.split('.');
  let value = window.translations[lang];
  
  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return key;
    }
  }
  
  return value || key;
}

function updateContent() {
  // Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = getTranslation(key);
  });
  
  // Update placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', getTranslation(key));
  });
  
  // Update title and alt attributes
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.setAttribute('title', getTranslation(key));
  });
  
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    el.setAttribute('alt', getTranslation(key));
  });
}

/**
 * Navigation
 */
function initializeNavigation() {
  // Mobile menu toggle
  DOM.mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
  
  // Header scroll effect
  window.addEventListener('scroll', handleScroll);
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleSmoothScroll);
  });
  
  // Active nav link on scroll
  setupScrollSpy();
}

function toggleMobileMenu() {
  AppState.isMenuOpen = !AppState.isMenuOpen;
  DOM.mobileMenu?.classList.toggle('open', AppState.isMenuOpen);
  DOM.body.style.overflow = AppState.isMenuOpen ? 'hidden' : '';
}

function handleScroll() {
  const scrollTop = window.pageYOffset;
  
  // Header background on scroll
  if (scrollTop > 50) {
    DOM.header?.classList.add('scrolled');
  } else {
    DOM.header?.classList.remove('scrolled');
  }
  
  // Back to top button visibility
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    backToTop.classList.toggle('visible', scrollTop > 500);
  }
  
  AppState.scrollPosition = scrollTop;
}

function handleSmoothScroll(e) {
  e.preventDefault();
  const targetId = e.currentTarget.getAttribute('href');
  if (!targetId || targetId === '#') return;
  
  const targetElement = document.querySelector(targetId);
  if (targetElement) {
    const headerOffset = 80;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
    
    // Close mobile menu if open
    if (AppState.isMenuOpen) {
      toggleMobileMenu();
    }
  }
}

function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });
}

/**
 * Portfolio
 */
function initializePortfolio() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      filterProjects(filter);
    });
  });
}

function filterProjects(filter) {
  const projects = document.querySelectorAll('.portfolio-card');
  
  projects.forEach(project => {
    const category = project.getAttribute('data-category');
    
    if (filter === 'all' || category === filter) {
      project.style.display = '';
      project.classList.add('fade-in');
    } else {
      project.style.display = 'none';
      project.classList.remove('fade-in');
    }
  });
}

async function loadProjects() {
  try {
    const response = await fetch('data/projects.json');
    const data = await response.json();
    window.projectsData = data;
    renderProjects(data.projects);
    renderGallery(data.projects);
  } catch (error) {
    console.error('Error loading projects:', error);
  }
}

function renderProjects(projects) {
  const grid = document.querySelector('.portfolio-grid');
  if (!grid) return;
  
  grid.innerHTML = projects.map(project => `
    <article class="portfolio-card" data-category="${project.category}" data-id="${project.id}">
      <div class="portfolio-image">
        <img src="assets/images/${project.image}" alt="${getTranslation(`project.title_${project.id}`)}" loading="lazy">
        <div class="portfolio-overlay">
          <a href="#" class="btn btn-primary" onclick="openProject('${project.id}'); return false;">
            ${getTranslation('View Details')}
          </a>
        </div>
      </div>
      <div class="portfolio-content">
        <span class="portfolio-category">${project.category}</span>
        <h3 class="portfolio-title">${getTranslation(`project.title_${project.id}`)}</h3>
        <p class="portfolio-description">${getTranslation(`project.desc_${project.id}`)}</p>
        <div class="portfolio-tags">
          ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
}

function openProject(projectId) {
  const project = window.projectsData?.projects.find(p => p.id === projectId);
  if (!project) return;
  
  AppState.currentProject = project;
  
  // Open lightbox or navigate to project detail
  showToast(`Opening: ${getTranslation(`project.title_${projectId}`)}`, 'success');
}

/**
 * Gallery
 */
function initializeGallery() {
  const tabs = document.querySelectorAll('.gallery-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const type = tab.getAttribute('data-type');
      filterGallery(type);
    });
  });
}

function filterGallery(type) {
  const items = document.querySelectorAll('.gallery-item');
  
  items.forEach(item => {
    const itemType = item.getAttribute('data-type');
    if (type === 'all' || itemType === type) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

function renderGallery(projects) {
  const grid = document.querySelector('.gallery-grid');
  if (!grid) return;
  
  let html = '';
  
  projects.forEach(project => {
    project.gallery?.forEach((image, index) => {
      html += `
        <div class="gallery-item" data-type="image" data-src="assets/images/${image}" onclick="openLightbox('assets/images/${image}', 'image')">
          <img src="assets/images/${image}" alt="Gallery image ${index + 1}" loading="lazy">
          <div class="gallery-overlay">
            <div class="gallery-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="11" y1="8" x2="11" y2="14"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
            </div>
          </div>
        </div>
      `;
    });
    
    project.videos?.forEach((video, index) => {
      html += `
        <div class="gallery-item" data-type="video" data-src="assets/videos/${video}" onclick="openLightbox('assets/videos/${video}', 'video')">
          <video src="assets/videos/${video}" poster="assets/images/video-poster.jpg" loading="lazy"></video>
          <div class="gallery-overlay">
            <div class="gallery-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            </div>
          </div>
        </div>
      `;
    });
  });
  
  grid.innerHTML = html;
}

/**
 * Lightbox
 */
function openLightbox(src, type) {
  if (!DOM.lightbox) return;
  
  AppState.isLightboxOpen = true;
  
  let content = '';
  if (type === 'image') {
    content = `<img src="${src}" alt="Lightbox image" class="lightbox-content">`;
  } else if (type === 'video') {
    content = `<video src="${src}" controls autoplay class="lightbox-content"></video>`;
  }
  
  DOM.lightbox.innerHTML = `
    ${content}
    <button class="lightbox-close" onclick="closeLightbox()">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  `;
  
  DOM.lightbox.classList.add('open');
  DOM.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!DOM.lightbox) return;
  
  AppState.isLightboxOpen = false;
  DOM.lightbox.classList.remove('open');
  DOM.body.style.overflow = '';
  
  // Stop video if playing
  const video = DOM.lightbox.querySelector('video');
  if (video) video.pause();
}

// Close lightbox on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && AppState.isLightboxOpen) {
    closeLightbox();
  }
});

// Close lightbox on background click
DOM.lightbox?.addEventListener('click', (e) => {
  if (e.target === DOM.lightbox) {
    closeLightbox();
  }
});

/**
 * FAQ Accordion
 */
function initializeFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      // Close other items
      faqItems.forEach(other => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
        }
      });
      
      // Toggle current item
      item.classList.toggle('open');
    });
  });
}

/**
 * Contact Form
 */
function initializeContactForm() {
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', handleFormSubmit);
  
  // Auto-save form data
  const inputs = form?.querySelectorAll('input, textarea, select');
  inputs?.forEach(input => {
    input.addEventListener('input', () => {
      saveFormData();
    });
  });
  
  // Load saved form data
  loadFormData();
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  // Show loading state
  submitBtn.innerHTML = `<span class="loader"></span> ${getTranslation('Sending...')}`;
  submitBtn.disabled = true;
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    showToast(getTranslation('Message Sent!'), 'success');
    form.reset();
    localStorage.removeItem('contactFormData');
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
}

function saveFormData() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  localStorage.setItem('contactFormData', JSON.stringify(data));
}

function loadFormData() {
  const saved = localStorage.getItem('contactFormData');
  if (!saved) return;
  
  try {
    const data = JSON.parse(saved);
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    Object.keys(data).forEach(key => {
      const input = form.querySelector(`[name="${key}"]`);
      if (input) {
        input.value = data[key];
      }
    });
  } catch (error) {
    console.error('Error loading form data:', error);
  }
}

/**
 * Animations
 */
function initializeAnimations() {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in', 'visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements with animation classes
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
  
  // Counter animation for stats
  animateCounters();
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-value[data-count]');
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    
    const current = Math.floor(start + (target - start) * easeOutQuart);
    element.textContent = current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toLocaleString();
    }
  }
  
  requestAnimationFrame(update);
}

/**
 * Auto-Save Feature
 */
function initializeAutoSave() {
  // Auto-save every 30 seconds
  AppState.autoSaveInterval = setInterval(() => {
    saveApplicationState();
  }, 30000);
  
  // Save before leaving
  window.addEventListener('beforeunload', () => {
    saveApplicationState();
  });
}

function saveApplicationState() {
  const state = {
    theme: AppState.currentTheme,
    language: AppState.currentLang,
    scrollPosition: window.pageYOffset,
    lastVisit: new Date().toISOString()
  };
  
  localStorage.setItem('nexcoreAppState', JSON.stringify(state));
  console.log('Auto-saved application state');
}

/**
 * Auto-Backup Feature
 */
function initializeBackup() {
  // Check if backup is needed
  const lastBackup = localStorage.getItem('lastBackup');
  const now = Date.now();
  
  if (!lastBackup || now - parseInt(lastBackup) > 86400000) { // 24 hours
    createBackup();
  }
  
  // Check for backup every hour
  AppState.backupInterval = setInterval(() => {
    checkBackup();
  }, 3600000);
}

function createBackup() {
  const backup = {
    timestamp: new Date().toISOString(),
    state: AppState,
    formData: localStorage.getItem('contactFormData'),
    appState: localStorage.getItem('nexcoreAppState')
  };
  
  // Store backup (in production, upload to cloud)
  localStorage.setItem('backup_' + Date.now(), JSON.stringify(backup));
  localStorage.setItem('lastBackup', Date.now().toString());
  
  console.log('Backup created');
  showToast('Backup created successfully', 'success');
}

function checkBackup() {
  const lastBackup = localStorage.getItem('lastBackup');
  const now = Date.now();
  
  if (!lastBackup || now - parseInt(lastBackup) > 86400000) {
    createBackup();
  }
}

/**
 * Toast Notifications
 */
function showToast(message, type = 'success') {
  if (!DOM.toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success' 
        ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
        : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'
      }
    </svg>
    <span>${message}</span>
  `;
  
  DOM.toastContainer.appendChild(toast);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Copy Code Function
 */
function copyCode(button) {
  const codeBlock = button.closest('.code-card').querySelector('code');
  if (!codeBlock) return;
  
  navigator.clipboard.writeText(codeBlock.textContent).then(() => {
    const originalText = button.innerHTML;
    button.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      <span>${getTranslation('Copied!')}</span>
    `;
    
    setTimeout(() => {
      button.innerHTML = originalText;
    }, 2000);
  });
}

/**
 * Export Functions to Global Scope
 */
window.toggleTheme = toggleTheme;
window.toggleLanguage = toggleLanguage;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.copyCode = copyCode;
window.openProject = openProject;
window.showToast = showToast;
