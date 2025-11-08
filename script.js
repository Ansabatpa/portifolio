// =====================================
// Open GitHub Repository Function
// =====================================
function openProject(url) {
  window.open(url, '_blank');
}

// =====================================
// Navigation & Smooth Scroll
// =====================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    
    // Add active class to clicked link
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if(href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('section, header');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if(pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// =====================================
// Theme Toggle (Dark/Light Mode)
// =====================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
  const theme = htmlElement.getAttribute('data-theme');
  const newTheme = theme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector('i');
  if(theme === 'dark') {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  } else {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
}

// =====================================
// Animated Skill Bars
// =====================================
const skillLevels = document.querySelectorAll('.skill-level');
let skillsAnimated = false;

function animateSkills() {
  if(skillsAnimated) return;
  
  skillLevels.forEach(bar => {
    const skill = bar.getAttribute('data-skill');
    setTimeout(() => {
      bar.style.width = skill + '%';
    }, 100);
  });
  
  skillsAnimated = true;
}

// Check if skills section is in viewport
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.target.classList.contains('skills') && entry.isIntersecting) {
      animateSkills();
    }
  });
}, observerOptions);

const skillsSection = document.querySelector('.skills');
if(skillsSection) {
  observer.observe(skillsSection);
}

// =====================================
// Scroll Animations (Fade In On Scroll)
// =====================================
const fadeElements = document.querySelectorAll('.project-card, .skill-item, .stat, .contact-item');

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// =====================================
// Parallax Effect (Hero Section)
// =====================================
const heroSection = document.querySelector('.hero');
if(heroSection) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroSection.style.backgroundPosition = `center ${scrollY * 0.5}px`;
  });
}

// =====================================
// Typing Animation (Optional Enhancement)
// =====================================
const heroSubtitle = document.querySelector('.hero-subtitle');
if(heroSubtitle && window.innerWidth > 768) {
  const text = heroSubtitle.textContent;
  heroSubtitle.textContent = '';
  let index = 0;
  
  function typeText() {
    if(index < text.length) {
      heroSubtitle.textContent += text[index];
      index++;
      setTimeout(typeText, 50);
    }
  }
  
  // Start typing after page loads
  window.addEventListener('load', () => {
    setTimeout(typeText, 500);
  });
}

// =====================================
// Scroll to Top Button
// =====================================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 45px;
  height: 45px;
  background: var(--primary-color, #00d4ff);
  color: var(--dark-bg, #0f1419);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  z-index: 999;
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  if(window.scrollY > 300) {
    scrollTopBtn.style.display = 'flex';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopBtn.addEventListener('mouseenter', () => {
  scrollTopBtn.style.transform = 'scale(1.1) translateY(-5px)';
  scrollTopBtn.style.boxShadow = '0 6px 20px rgba(0, 212, 255, 0.5)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
  scrollTopBtn.style.transform = 'scale(1) translateY(0)';
  scrollTopBtn.style.boxShadow = '0 4px 12px rgba(0, 212, 255, 0.3)';
});

// =====================================
// Add CSS for Animations
// =====================================
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .scroll-top-btn:hover {
    background: var(--secondary-color, #ff006e);
  }

  .project-card {
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .project-card:hover {
    transform: translateY(-8px);
  }

  .project-card:active {
    transform: translateY(-4px);
  }

  .github-icon {
    font-size: 1.5rem;
    color: var(--primary-color);
    transition: all 0.3s ease;
  }

  .project-card:hover .github-icon {
    transform: scale(1.2);
  }

  .view-repo {
    color: var(--primary-color);
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }

  .project-card:hover .view-repo {
    text-decoration: underline;
  }
`;
document.head.appendChild(style);

// =====================================
// Performance: Lazy Loading Images (if any)
// =====================================
if('IntersectionObserver' in window) {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// =====================================
// Accessibility: Focus Management
// =====================================
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') {
    // Close any open modals or expanded elements
    navMenu.classList.remove('active');
  }
});

// =====================================
// Console Message (Fun Easter Egg)
// =====================================
console.log('%cWelcome to Mohammed Ansab A\'s Portfolio!', 'font-size: 20px; color: #00d4ff; font-weight: bold;');
console.log('%cCheck out my GitHub: https://github.com/Ansabatpa', 'font-size: 14px; color: #00d4ff;');
console.log('%cConnect with me on LinkedIn: https://www.linkedin.com/in/ansabali007', 'font-size: 14px; color: #00d4ff;');
console.log('%cFollow me on Instagram: @Ansab._17', 'font-size: 14px; color: #00d4ff;');

// =====================================
// Performance Monitoring
// =====================================
window.addEventListener('load', () => {
  if(window.performance && window.performance.timing) {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('%cPage Load Time: ' + pageLoadTime + 'ms', 'color: #00ff88; font-weight: bold;');
  }
});