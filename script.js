// ===== DOM Elements =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const typingText = document.querySelector('.text');
const cursor = document.querySelector('.cursor');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.querySelector('.newsletter-form');
const backToTopButton = document.querySelector('.back-to-top');
const scrollProgress = document.querySelector('.scroll-progress');
const currentYearElement = document.getElementById('current-year');

// ===== Typing Animation =====
const typingWords = [
    "Sajid Hussain",
    "Software Engineer",
    "Cybersecurity Enthusiast",
    "Full Stack Developer"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentWord = typingWords[wordIndex];
    
    if (isDeleting) {
        // Deleting characters
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        // Typing characters
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    // Check if word is complete
    if (!isDeleting && charIndex === currentWord.length) {
        // Pause at end
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Move to next word
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
    }

    setTimeout(typeEffect, typingSpeed);
}

// ===== Mobile Menu Toggle =====
function toggleMobileMenu() {
    const isActive = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isActive);
    menuToggle.innerHTML = isActive 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    
    // Prevent body scrolling when menu is open
    document.body.style.overflow = isActive ? 'hidden' : '';
}

menuToggle.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = '';
    });
});

// ===== Navbar Scroll Effect =====
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    // Add/remove scrolled class
    if (scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Progress Indicator =====
function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
}

// ===== Back to Top Button =====
function handleBackToTop() {
    if (window.scrollY > 500) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
}

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Form Validation and Submission =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        max-width: 350px;
        z-index: 9999;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.3s ease forwards;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
            }
            to {
                transform: translateX(0);
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
            }
            to {
                transform: translateX(400px);
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease forwards';
    }, 10);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 5000);
    
    // Close button functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        clearTimeout(autoRemove);
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    });
}

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            // Reset form labels
            const labels = contactForm.querySelectorAll('label');
            labels.forEach(label => {
                label.style.top = '1.2rem';
                label.style.left = '1.2rem';
                label.style.fontSize = '1rem';
            });
        }, 1000);
    });
}

// Newsletter Form Submission
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (!email) {
            showNotification('Please enter your email address', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate subscription (replace with actual API call)
        setTimeout(() => {
            showNotification('Thank you for subscribing!', 'success');
            emailInput.value = '';
        }, 500);
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            
            // Animate skill bars if in view
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            });
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.detail-item, .project-card, .info-card').forEach(element => {
    observer.observe(element);
});

// ===== Image Lazy Loading =====
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '1';
            img.style.transform = 'translateY(0)';
            imageObserver.unobserve(img);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px 100px 0px'
});

document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'translateY(20px)';
    img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    imageObserver.observe(img);
});

// ===== Current Year in Footer =====
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// ===== Project Card Hover Effects =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    // Start typing animation
    setTimeout(typeEffect, 1000);
    
    // Update current year
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Add scroll event listeners
    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        updateScrollProgress();
        handleBackToTop();
    });
    
    // Initial calls
    handleNavbarScroll();
    updateScrollProgress();
    handleBackToTop();
    
    // Form input label animation
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            const label = input.nextElementSibling;
            if (label && label.tagName === 'LABEL') {
                label.style.top = '-0.5rem';
                label.style.left = '0.8rem';
                label.style.fontSize = '0.8rem';
                label.style.color = 'var(--secondary)';
                label.style.background = 'var(--primary)';
                label.style.padding = '0 0.5rem';
            }
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                const label = input.nextElementSibling;
                if (label && label.tagName === 'LABEL') {
                    label.style.top = '1.2rem';
                    label.style.left = '1.2rem';
                    label.style.fontSize = '1rem';
                    label.style.color = 'var(--text-muted)';
                    label.style.background = 'transparent';
                    label.style.padding = '0';
                }
            }
        });
    });
    
    // Initialize all animations
    document.querySelectorAll('section').forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
});

// ===== Error Handling =====
window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
    // You could add error reporting here
});

// ===== Performance Optimization =====
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        handleNavbarScroll();
        updateScrollProgress();
        handleBackToTop();
    }, 10);
});

// ===== Accessibility Improvements =====
// Add keyboard navigation for interactive elements
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        toggleMobileMenu();
    }
    
    // Focus trap for mobile menu
    if (e.key === 'Tab' && navLinks.classList.contains('active')) {
        const focusableElements = navLinks.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            // Shift + Tab
            if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            // Tab
            if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }
});

// Add ARIA attributes dynamically
function enhanceAccessibility() {
    // Add aria-label to social links
    document.querySelectorAll('.social-link').forEach((link, index) => {
        const platforms = ['GitHub', 'LinkedIn', 'Twitter', 'CodePen'];
        if (platforms[index]) {
            link.setAttribute('aria-label', `Visit my ${platforms[index]} profile`);
        }
    });
    
    // Add aria-label to project links
    document.querySelectorAll('.project-link').forEach(link => {
        link.setAttribute('aria-label', 'View project details');
    });
    
    // Add aria-label to form buttons
    document.querySelectorAll('button[type="submit"]').forEach(button => {
        if (!button.getAttribute('aria-label')) {
            const text = button.textContent.trim();
            button.setAttribute('aria-label', text || 'Submit form');
        }
    });
}

// Initialize accessibility enhancements
enhanceAccessibility();

// ===== Responsive Image Handling =====
function handleResponsiveImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Skip if already has srcset
        if (!img.srcset) {
            const src = img.src;
            // You could implement srcset generation here based on your needs
            // For now, we'll just ensure proper alt text
            if (!img.alt) {
                img.alt = 'Portfolio image';
            }
        }
    });
}

// Initialize responsive images
handleResponsiveImages();

// ===== Theme Toggle (Optional Feature) =====
// Uncomment to enable theme toggle functionality
/*
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.setAttribute('aria-label', 'Toggle theme');
themeToggle.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--gradient-primary);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: var(--shadow-glow);
    transition: all var(--transition-normal);
`;

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.style.background = 'var(--gradient-primary)';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.style.background = 'var(--gradient-primary)';
        localStorage.setItem('theme', 'dark');
    }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

document.body.appendChild(themeToggle);

// Add light mode styles
const lightModeStyles = document.createElement('style');
lightModeStyles.textContent = `
    body.light-mode {
        background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        color: #1e293b;
    }
    
    body.light-mode .navbar {
        background: rgba(248, 250, 252, 0.95);
        border-bottom: 1px solid rgba(15, 23, 42, 0.1);
    }
    
    body.light-mode .logo-text,
    body.light-mode .nav-link,
    body.light-mode h2,
    body.light-mode h3,
    body.light-mode h4,
    body.light-mode .project-title,
    body.light-mode .footer-logo-main h3,
    body.light-mode .footer-links h4,
    body.light-mode .footer-newsletter h4 {
        color: #0f172a;
    }
    
    body.light-mode p,
    body.light-mode .detail-main,
    body.light-mode .project-description {
        color: #475569;
    }
    
    body.light-mode .detail-item,
    body.light-mode .project-card,
    body.light-mode .contact-form,
    body.light-mode .info-card {
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(15, 23, 42, 0.1);
    }
    
    body.light-mode .btn-outline {
        color: #0f172a;
        border-color: #0f172a;
    }
    
    body.light-mode .btn-outline:hover {
        background: #0f172a;
        color: #f8fafc;
    }
    
    body.light-mode .footer {
        background: rgba(248, 250, 252, 0.95);
        border-top: 1px solid rgba(15, 23, 42, 0.1);
    }
    
    body.light-mode .footer-wave svg {
        fill: rgba(248, 250, 252, 0.95);
    }
`;

document.head.appendChild(lightModeStyles);
*/

// ===== Performance Monitoring =====
if ('performance' in window) {
    // Log page load performance
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const loadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        // You could send this to analytics
        // sendToAnalytics({ loadTime });
    });
}