// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const nav = document.getElementById('nav');
const accessibilityBtn = document.getElementById('accessibility-btn');
const accessibilityPanel = document.getElementById('accessibility-panel');
const closeAccessibilityBtn = document.getElementById('close-accessibility');
const gdprBanner = document.getElementById('gdpr-banner');
const contactForm = document.getElementById('contact-form');

// Accessibility controls
const fontIncreaseBtn = document.getElementById('font-increase');
const fontDecreaseBtn = document.getElementById('font-decrease');
const highContrastBtn = document.getElementById('high-contrast');
const resetAccessibilityBtn = document.getElementById('reset-accessibility');

// GDPR controls
const acceptAllBtn = document.getElementById('accept-all');
const rejectAllBtn = document.getElementById('reject-all');
const configureCookiesBtn = document.getElementById('configure-cookies');

// State management
let fontSize = 100;
let isHighContrast = false;
let isMenuOpen = false;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    checkCookieConsent();
    setupSmoothScrolling();
    setupIntersectionObserver();
    loadAccessibilitySettings();
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Accessibility panel
    if (accessibilityBtn) {
        accessibilityBtn.addEventListener('click', toggleAccessibilityPanel);
    }
    
    if (closeAccessibilityBtn) {
        closeAccessibilityBtn.addEventListener('click', closeAccessibilityPanel);
    }

    // Accessibility controls
    if (fontIncreaseBtn) fontIncreaseBtn.addEventListener('click', increaseFontSize);
    if (fontDecreaseBtn) fontDecreaseBtn.addEventListener('click', decreaseFontSize);
    if (highContrastBtn) highContrastBtn.addEventListener('click', toggleHighContrast);
    if (resetAccessibilityBtn) resetAccessibilityBtn.addEventListener('click', resetAccessibility);

    // GDPR controls
    if (acceptAllBtn) acceptAllBtn.addEventListener('click', acceptAllCookies);
    if (rejectAllBtn) rejectAllBtn.addEventListener('click', rejectAllCookies);
    if (configureCookiesBtn) configureCookiesBtn.addEventListener('click', configureCookies);

    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Close panels on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (!accessibilityPanel.classList.contains('hidden')) {
                closeAccessibilityPanel();
            }
            if (isMenuOpen) {
                toggleMobileMenu();
            }
        }
    });

    // Close panels on outside click
    document.addEventListener('click', function(e) {
        if (!accessibilityPanel.contains(e.target) && !accessibilityBtn.contains(e.target)) {
            if (!accessibilityPanel.classList.contains('hidden')) {
                closeAccessibilityPanel();
            }
        }
    });

    // Window resize handler
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && isMenuOpen) {
            toggleMobileMenu();
        }
    });
}

// Mobile Menu Functions
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (mobileMenuBtn) {
        mobileMenuBtn.classList.toggle('active');
    }
    
    if (nav) {
        nav.classList.toggle('active');
    }
    
    // Update ARIA attribute
    if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', isMenuOpen);
    }
}

// Accessibility Functions
function toggleAccessibilityPanel() {
    const isHidden = accessibilityPanel.classList.contains('hidden');
    
    if (isHidden) {
        accessibilityPanel.classList.remove('hidden');
        accessibilityBtn.setAttribute('aria-expanded', 'true');
    } else {
        closeAccessibilityPanel();
    }
}

function closeAccessibilityPanel() {
    accessibilityPanel.classList.add('hidden');
    accessibilityBtn.setAttribute('aria-expanded', 'false');
}

function increaseFontSize() {
    if (fontSize < 150) {
        fontSize += 10;
        applyFontSize();
        saveAccessibilitySettings();
        showAccessibilityFeedback('Tamaño de texto aumentado');
    }
}

function decreaseFontSize() {
    if (fontSize > 80) {
        fontSize -= 10;
        applyFontSize();
        saveAccessibilitySettings();
        showAccessibilityFeedback('Tamaño de texto disminuido');
    }
}

function applyFontSize() {
    document.documentElement.style.fontSize = fontSize + '%';
}

function toggleHighContrast() {
    isHighContrast = !isHighContrast;
    
    if (isHighContrast) {
        document.body.classList.add('high-contrast');
        showAccessibilityFeedback('Alto contraste activado');
    } else {
        document.body.classList.remove('high-contrast');
        showAccessibilityFeedback('Alto contraste desactivado');
    }
    
    saveAccessibilitySettings();
}

function resetAccessibility() {
    fontSize = 100;
    isHighContrast = false;
    
    applyFontSize();
    document.body.classList.remove('high-contrast');
    document.body.classList.remove('large-text');
    
    saveAccessibilitySettings();
    showAccessibilityFeedback('Configuración de accesibilidad restablecida');
}

function saveAccessibilitySettings() {
    // Since we can't use localStorage, we'll just keep settings for the session
    // In a real implementation, this would be saved to localStorage or cookies
}

function loadAccessibilitySettings() {
    // Since we can't use localStorage, settings will reset on page reload
    // In a real implementation, this would load from localStorage or cookies
}

function showAccessibilityFeedback(message) {
    // Create and show feedback message
    const feedback = document.createElement('div');
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary);
        color: white;
        padding: 12px 24px;
        border-radius: 6px;
        z-index: 10000;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// GDPR Functions
function checkCookieConsent() {
    // Show GDPR banner on first visit
    // In a real implementation, this would check for existing consent
    setTimeout(() => {
        if (gdprBanner) {
            gdprBanner.classList.remove('hidden');
        }
    }, 1000);
}

function acceptAllCookies() {
    hideGdprBanner();
    showGdprFeedback('Todas las cookies han sido aceptadas');
    // In a real implementation, this would set consent cookies
}

function rejectAllCookies() {
    hideGdprBanner();
    showGdprFeedback('Solo se utilizarán cookies esenciales');
    // In a real implementation, this would set rejection cookies
}

function configureCookies() {
    hideGdprBanner();
    showCookieConfigModal();
}

function hideGdprBanner() {
    if (gdprBanner) {
        gdprBanner.classList.add('hidden');
    }
}

function showGdprFeedback(message) {
    const feedback = document.createElement('div');
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--color-success);
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        z-index: 10000;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 4000);
}

function showCookieConfigModal() {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 10001; display: flex; align-items: center; justify-content: center; padding: 20px;">
            <div style="background: var(--color-surface); border-radius: 12px; padding: 32px; max-width: 500px; width: 100%; max-height: 80vh; overflow-y: auto; position: relative;">
                <button id="close-cookie-modal" style="position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--color-text-secondary);">&times;</button>
                <h3 style="color: var(--color-text); margin-bottom: 20px;">Configuración de Cookies</h3>
                <div style="margin-bottom: 20px;">
                    <label style="display: flex; align-items: center; margin-bottom: 12px; cursor: pointer;">
                        <input type="checkbox" checked disabled style="margin-right: 12px;">
                        <div>
                            <strong style="color: var(--color-text);">Cookies Esenciales</strong>
                            <p style="color: var(--color-text-secondary); margin: 4px 0 0 0; font-size: 14px;">Necesarias para el funcionamiento básico del sitio web.</p>
                        </div>
                    </label>
                    <label style="display: flex; align-items: center; margin-bottom: 12px; cursor: pointer;">
                        <input type="checkbox" id="analytics-cookies" style="margin-right: 12px;">
                        <div>
                            <strong style="color: var(--color-text);">Cookies de Análisis</strong>
                            <p style="color: var(--color-text-secondary); margin: 4px 0 0 0; font-size: 14px;">Nos ayudan a entender cómo los usuarios interactúan con el sitio web.</p>
                        </div>
                    </label>
                    <label style="display: flex; align-items: center; margin-bottom: 20px; cursor: pointer;">
                        <input type="checkbox" id="marketing-cookies" style="margin-right: 12px;">
                        <div>
                            <strong style="color: var(--color-text);">Cookies de Marketing</strong>
                            <p style="color: var(--color-text-secondary); margin: 4px 0 0 0; font-size: 14px;">Se utilizan para mostrar anuncios relevantes.</p>
                        </div>
                    </label>
                </div>
                <div style="display: flex; gap: 12px; justify-content: flex-end;">
                    <button id="save-cookie-preferences" class="btn btn--primary">Guardar Preferencias</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners for modal
    const closeBtn = modal.querySelector('#close-cookie-modal');
    const saveBtn = modal.querySelector('#save-cookie-preferences');
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    saveBtn.addEventListener('click', () => {
        const analytics = modal.querySelector('#analytics-cookies').checked;
        const marketing = modal.querySelector('#marketing-cookies').checked;
        
        modal.remove();
        showGdprFeedback('Preferencias de cookies guardadas');
        
        // In a real implementation, this would save the preferences
    });
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Contact Form Functions
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success message
        showFormFeedback('¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.', 'success');
        
        // Reset form
        e.target.reset();
        
        // In a real implementation, this would send the data to a server
        console.log('Form data:', data);
    }, 2000);
}

function showFormFeedback(message, type = 'success') {
    const feedback = document.createElement('div');
    feedback.textContent = message;
    
    const backgroundColor = type === 'success' ? 'var(--color-success)' : 'var(--color-error)';
    
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${backgroundColor};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 90%;
        text-align: center;
        line-height: 1.4;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateX(-50%) translateY(-20px)';
        feedback.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            feedback.remove();
        }, 300);
    }, 5000);
}

// Smooth Scrolling
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (isMenuOpen) {
                    toggleMobileMenu();
                }
                
                // Update URL without triggering scroll
                history.pushState(null, null, targetId);
            }
        });
    });
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-item, .contact-item, .blog-post, .installation-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Header scroll effect
function setupHeaderScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// Phone number formatting for better UX
function formatPhoneNumbers() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        link.addEventListener('click', () => {
            showFormFeedback('Iniciando llamada...', 'info');
        });
    });
}

// Lazy loading for better performance
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In a production environment, you might want to send this to a logging service
});

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here in a production app
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    setupHeaderScrollEffect();
    formatPhoneNumbers();
    setupLazyLoading();
});

// Keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    // Tab trapping in modals
    if (e.key === 'Tab') {
        const modal = document.querySelector('[style*="position: fixed"][style*="z-index: 10001"]');
        if (modal) {
            const focusableElements = modal.querySelectorAll('button, input, select, textarea, a[href]');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    }
});

// Print functionality
function setupPrintStyles() {
    const printBtn = document.createElement('button');
    printBtn.textContent = 'Imprimir';
    printBtn.className = 'btn btn--outline';
    printBtn.style.position = 'fixed';
    printBtn.style.bottom = '20px';
    printBtn.style.left = '20px';
    printBtn.style.zIndex = '999';
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    // Only show print button on larger screens
    if (window.innerWidth > 768) {
        document.body.appendChild(printBtn);
    }
}

// Final initialization
window.addEventListener('load', function() {
    setupPrintStyles();
    
    // Hide loading spinner if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
    
    // Add loaded class to body
    document.body.classList.add('loaded');
});

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleMobileMenu,
        increaseFontSize,
        decreaseFontSize,
        toggleHighContrast,
        resetAccessibility
    };
}