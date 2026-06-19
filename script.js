// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ============= SMOOTH SCROLL BEHAVIOR =============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ============= NAVBAR EFFECTS =============
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  
  if (scrollTop > 50) {
    navbar.style.background = 'rgba(10, 14, 39, 0.95)';
    navbar.style.backdropFilter = 'blur(30px)';
  } else {
    navbar.style.background = 'rgba(10, 14, 39, 0.85)';
    navbar.style.backdropFilter = 'blur(20px)';
  }
  
  lastScrollTop = scrollTop;
});

// ============= ANIMATED COUNTER =============
function animateCounter(element, target) {
  let current = 0;
  const increment = target / 60;
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current).toLocaleString();
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toLocaleString();
    }
  };
  
  updateCounter();
}

// Trigger counters on scroll
const statElements = document.querySelectorAll('.stat-number');
let counterAnimated = false;

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterAnimated) {
      counterAnimated = true;
      statElements.forEach(el => {
        const target = parseInt(el.dataset.count.replace(/,|B|M/g, ''));
        animateCounter(el, target);
      });
    }
  });
}, { threshold: 0.5 });

statElements.forEach(el => counterObserver.observe(el));

// ============= SCROLL ANIMATIONS WITH GSAP =============
// Property cards stagger animation
gsap.utils.toArray('.property-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    delay: i * 0.1,
    ease: 'power2.out'
  });
});

// Feature cards animation
gsap.utils.toArray('.feature-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    delay: i * 0.1,
    ease: 'power2.out'
  });
});

// Testimonial cards animation
gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    delay: i * 0.1,
    ease: 'power2.out'
  });
});

// Section headers animation
gsap.utils.toArray('.section-header').forEach((header) => {
  const h2 = header.querySelector('h2');
  const p = header.querySelector('p');
  
  gsap.from(h2, {
    scrollTrigger: {
      trigger: header,
      start: 'top 80%'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power2.out'
  });
  
  gsap.from(p, {
    scrollTrigger: {
      trigger: header,
      start: 'top 80%'
    },
    opacity: 0,
    y: 20,
    duration: 0.8,
    delay: 0.2,
    ease: 'power2.out'
  });
});

// About section image parallax
const aboutImage = document.querySelector('.about-image img');
if (aboutImage) {
  gsap.from(aboutImage, {
    scrollTrigger: {
      trigger: aboutImage,
      start: 'top 80%'
    },
    opacity: 0,
    x: 40,
    duration: 0.8,
    ease: 'power2.out'
  });
  
  gsap.to(aboutImage, {
    scrollTrigger: {
      trigger: aboutImage,
      start: 'top 50%',
      end: 'bottom 50%',
      scrub: 1
    },
    y: -30,
    ease: 'none'
  });
}

// ============= BUTTON HOVER EFFECTS =============
function addMagneticButton(selector) {
  const buttons = document.querySelectorAll(selector);
  
  buttons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.4,
        ease: 'elastic.out(1.2, 0.5)'
      });
    });
  });
}

addMagneticButton('.search-btn');
addMagneticButton('.virtual-tour-btn');
addMagneticButton('.details-btn');
addMagneticButton('.explore-btn');
addMagneticButton('.submit-btn');

// ============= FAVORITE BUTTON INTERACTION =============
document.querySelectorAll('.favorite-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    if (btn.textContent === '♡') {
      btn.textContent = '♥';
      gsap.to(btn, {
        scale: 1.3,
        color: '#d4af37',
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
    } else {
      btn.textContent = '♡';
      gsap.to(btn, {
        scale: 1,
        color: '#ffffff',
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
    }
  });
});

// ============= FORM INTERACTION =============
document.querySelectorAll('.search-input').forEach(input => {
  input.addEventListener('focus', () => {
    gsap.to(input, {
      boxShadow: '0 0 15px rgba(0, 217, 255, 0.2)',
      duration: 0.3
    });
  });
  
  input.addEventListener('blur', () => {
    gsap.to(input, {
      boxShadow: '0 0 0px rgba(0, 217, 255, 0)',
      duration: 0.3
    });
  });
});

// ============= CONSULTATION FORM SUBMISSION =============
const consultationForm = document.querySelector('.consultation-form');
if (consultationForm) {
  consultationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Visual feedback
    const submitBtn = consultationForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Consulting...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.textContent = '✓ Scheduled Successfully';
      gsap.to(submitBtn, {
        background: 'linear-gradient(135deg, #00d9ff, #00d9ff)',
        duration: 0.5
      });
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        gsap.to(submitBtn, {
          background: 'linear-gradient(135deg, #d4af37, #e8c547)',
          duration: 0.5
        });
        consultationForm.reset();
      }, 2000);
    }, 1500);
  });
}

// ============= MARKET INSIGHTS CHART =============
const chartCanvas = document.getElementById('market-chart');
if (chartCanvas) {
  const ctx = chartCanvas.getContext('2d');
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Luxury Property Index',
          data: [100, 105, 103, 110, 115, 118, 122, 120, 125, 130, 128, 135],
          borderColor: '#d4af37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#d4af37',
          pointBorderColor: '#d4af37',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Market Sentiment',
          data: [90, 95, 98, 102, 108, 112, 115, 118, 120, 125, 122, 128],
          borderColor: '#00d9ff',
          backgroundColor: 'rgba(0, 217, 255, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#00d9ff',
          pointBorderColor: '#00d9ff',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: {
            color: '#c0c5d0',
            font: {
              size: 12,
              weight: '600'
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: {
            color: 'rgba(212, 175, 55, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: '#c0c5d0'
          }
        },
        x: {
          grid: {
            display: false,
            drawBorder: false
          },
          ticks: {
            color: '#c0c5d0'
          }
        }
      }
    }
  });
}

// ============= PARALLAX EFFECT =============
window.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  document.querySelectorAll('.collection-item').forEach(item => {
    const depth = item.dataset.depth || 0.1;
    const moveX = (x - 0.5) * 20 * depth;
    const moveY = (y - 0.5) * 20 * depth;
    
    gsap.to(item, {
      x: moveX,
      y: moveY,
      duration: 0.5,
      ease: 'power1.out'
    });
  });
});

// ============= SCROLL REVEAL FOR CTA SECTION =============
const ctaSection = document.querySelector('.cta-section');
if (ctaSection) {
  gsap.from(ctaSection, {
    scrollTrigger: {
      trigger: ctaSection,
      start: 'top 80%'
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power2.out'
  });
  
  gsap.from(ctaSection.querySelector('.cta-content h2'), {
    scrollTrigger: {
      trigger: ctaSection,
      start: 'top 70%'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2,
    ease: 'power2.out'
  });
}

// ============= SCROLL PROGRESS INDICATOR =============
window.addEventListener('scroll', () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = window.scrollY / scrollHeight;
  
  // Optional: Add scroll progress bar
  // You can add a visual indicator here if needed
});

// ============= LUXURY HOVER EFFECTS ON CARDS =============
document.querySelectorAll('.property-card, .feature-card, .testimonial-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      boxShadow: '0 20px 50px rgba(0, 217, 255, 0.15), 0 0 30px rgba(212, 175, 55, 0.1)',
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      boxShadow: '0 0 0px rgba(0, 217, 255, 0)',
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// ============= COLLECTION ITEM INTERACTION =============
document.querySelectorAll('.collection-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    gsap.to(item, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  item.addEventListener('mouseleave', () => {
    gsap.to(item, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// ============= FLOATING ANIMATION FOR ELEMENTS =============
function addFloatingAnimation(selector) {
  gsap.utils.toArray(selector).forEach((element, i) => {
    gsap.to(element, {
      y: -5,
      duration: 3 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });
}

addFloatingAnimation('.stat-item');

// ============= INIT ON DOM READY =============
document.addEventListener('DOMContentLoaded', () => {
  // Refresh ScrollTrigger after all content loads
  ScrollTrigger.refresh();
});

// ============= WINDOW RESIZE HANDLER =============
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

// ============= PREVENT FORM SUBMISSION RELOADS =============
document.addEventListener('submit', (e) => {
  if (e.target.classList.contains('newsletter-form')) {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const btn = e.target.querySelector('button');
    
    gsap.to(btn, {
      background: 'var(--accent-cyan)',
      duration: 0.3
    });
    
    setTimeout(() => {
      input.value = '';
      gsap.to(btn, {
        background: 'var(--accent-gold)',
        duration: 0.3
      });
    }, 1000);
  }
});

// ============= LUXURY ACCENT ANIMATIONS =============
const accentElements = document.querySelectorAll('.stat-number, .property-price, .insight-value');
accentElements.forEach(element => {
  element.addEventListener('mouseenter', () => {
    gsap.to(element, {
      color: '#00d9ff',
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      color: '#d4af37',
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// ============= NAVBAR LINK ACTIVE STATE =============
const navLinks = document.querySelectorAll('.nav-menu a');
window.addEventListener('scroll', () => {
  let current = '';
  document.querySelectorAll('section').forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#d4af37';
    } else {
      link.style.color = '#e8e9ed';
    }
  });
});

// ============= VIRTUAL TOUR BUTTON INTERACTION =============
document.querySelectorAll('.virtual-tour-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    gsap.to(btn, {
      scale: 1.1,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
    
    // Placeholder for virtual tour
    console.log('Opening virtual tour...');
  });
});

console.log('LUXE HEIGHTS - Premium Real Estate Platform Initialized');
