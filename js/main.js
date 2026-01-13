/**
 * WILD BREATHING - JavaScript Principal
 * Funcionalidad: Navegación, formularios, animaciones, UX
 */

// ===== Estado de la aplicación =====
const app = {
    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupForms();
        this.setupAnimations();
        this.setupMobileMenu();
        console.log('Wild Breathing - Web cargada ✓');
    }
};

// ===== Navegación y Header =====
const navigation = {
    header: null,
    
    init() {
        this.header = document.querySelector('.header') || document.querySelector('.navbar');
        if (this.header) {
            this.handleScroll();
            this.setupSmoothScroll();
        }
    },
    
    handleScroll() {
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Añadir clase "scrolled" al header cuando se hace scroll
            if (currentScroll > 50) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    },
    
    setupSmoothScroll() {
        // Smooth scroll para enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

// ===== Menú móvil =====
const mobileMenu = {
    toggle: null,
    menu: null,
    isOpen: false,
    
    init() {
        this.toggle = document.querySelector('.menu-toggle') || document.querySelector('.mobile-menu-toggle') || document.getElementById('mobileMenuToggle');
        this.menu = document.querySelector('.nav-links') || document.querySelector('.nav-menu') || document.getElementById('navMenu');
        
        if (this.toggle && this.menu) {
            this.setupToggle();
            this.closeOnClickOutside();
            this.closeOnLinkClick();
        }
    },
    
    setupToggle() {
        this.toggle.addEventListener('click', () => {
            this.isOpen = !this.isOpen;
            this.menu.classList.toggle('active');
            this.toggle.textContent = this.isOpen ? '✕' : '☰';
            
            // Prevenir scroll cuando el menú está abierto
            document.body.style.overflow = this.isOpen ? 'hidden' : '';
        });
    },
    
    closeOnClickOutside() {
        document.addEventListener('click', (e) => {
            if (this.isOpen && 
                !this.menu.contains(e.target) && 
                !this.toggle.contains(e.target)) {
                this.close();
            }
        });
    },
    
    closeOnLinkClick() {
        this.menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                this.close();
            });
        });
    },
    
    close() {
        this.isOpen = false;
        this.menu.classList.remove('active');
        this.toggle.textContent = '☰';
        document.body.style.overflow = '';
    }
};

// ===== Efectos de scroll y animaciones =====
const scrollEffects = {
    init() {
        this.setupIntersectionObserver();
        this.setupParallax();
    },
    
    setupIntersectionObserver() {
        // Animación de fade-in para elementos
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observar cards y secciones
        document.querySelectorAll('.card, .service-content, .about-content, .contact-content').forEach(el => {
            observer.observe(el);
        });
    },
    
    setupParallax() {
        // Efecto parallax ligero en el hero
        const hero = document.querySelector('.hero');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.5;
                hero.style.transform = `translateY(${rate}px)`;
            });
        }
    }
};

// ===== Formularios =====
const forms = {
    init() {
        this.setupContactForm();
        this.setupValidation();
    },
    
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm(contactForm)) {
                this.submitForm(contactForm);
            }
        });
    },
    
    validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showError(input, 'Este campo es obligatorio');
                isValid = false;
            } else {
                this.clearError(input);
                
                // Validación de email
                if (input.type === 'email' && !this.isValidEmail(input.value)) {
                    this.showError(input, 'Email no válido');
                    isValid = false;
                }
                
                // Validación de teléfono
                if (input.type === 'tel' && !this.isValidPhone(input.value)) {
                    this.showError(input, 'Teléfono no válido');
                    isValid = false;
                }
            }
        });
        
        return isValid;
    },
    
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    
    isValidPhone(phone) {
        return /^[\d\s\+\-\(\)]{9,}$/.test(phone);
    },
    
    showError(input, message) {
        this.clearError(input);
        
        input.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#dc2626';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        
        input.parentElement.appendChild(errorDiv);
    },
    
    clearError(input) {
        input.classList.remove('error');
        const errorMsg = input.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    },
    
    setupValidation() {
        // Validación en tiempo real
        const inputs = document.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    this.showError(input, 'Este campo es obligatorio');
                } else {
                    this.clearError(input);
                }
            });
            
            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.clearError(input);
                }
            });
        });
    },
    
    async submitForm(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Deshabilitar botón y mostrar loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        
        // Recoger datos del formulario
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        try {
            // Simular envío (aquí podrías integrar con un servicio real)
            await this.simulateSubmit(data);
            
            // Mostrar mensaje de éxito
            this.showSuccess(form);
            form.reset();
            
            // Redireccionar a WhatsApp (opcional)
            setTimeout(() => {
                const message = `Hola! Me gustaría obtener más información sobre ${data.servicio || 'sus servicios'}.`;
                const whatsappUrl = `https://wa.me/34640915772?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
            }, 2000);
            
        } catch (error) {
            this.showError(form, 'Error al enviar el formulario. Por favor, intenta de nuevo.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    },
    
    simulateSubmit(data) {
        return new Promise((resolve) => {
            console.log('Datos del formulario:', data);
            setTimeout(resolve, 1500);
        });
    },
    
    showSuccess(form) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: #059669;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            font-weight: 500;
        `;
        successDiv.textContent = '¡Mensaje enviado correctamente! Te redirigiremos a WhatsApp...';
        
        form.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
};

// ===== Animaciones adicionales =====
const animations = {
    init() {
        this.setupCounters();
        this.setupHoverEffects();
        this.setupScrollIndicator();
    },
    
    setupScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const servicesSection = document.getElementById('servicios') || document.querySelector('.services');
                if (servicesSection) {
                    utils.scrollToElement(servicesSection);
                }
            });
            
            // Ocultar indicador al hacer scroll
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 100) {
                    scrollIndicator.style.opacity = '0';
                } else {
                    scrollIndicator.style.opacity = '1';
                }
            });
        }
    },
    
    setupCounters() {
        // Animación de contadores para estadísticas
        const counters = document.querySelectorAll('.stat-number');
        if (counters.length === 0) return;
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => observer.observe(counter));
    },
    
    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        };
        
        updateCounter();
    },
    
    setupHoverEffects() {
        // Efectos suaves en las tarjetas
        const cards = document.querySelectorAll('.card, .testimonial-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'all 0.3s ease';
            });
        });
    }
};

// ===== WhatsApp Helper =====
const whatsapp = {
    number: '34640915772',
    
    openChat(message = '') {
        const defaultMessage = message || 'Hola! Me gustaría obtener más información sobre Wild Breathing.';
        const url = `https://wa.me/${this.number}?text=${encodeURIComponent(defaultMessage)}`;
        window.open(url, '_blank');
    },
    
    init() {
        // Agregar evento a botones de WhatsApp
        document.querySelectorAll('[data-whatsapp]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const message = btn.getAttribute('data-message') || '';
                this.openChat(message);
            });
        });
    }
};

// ===== Utilidades =====
const utils = {
    // Debounce para optimizar eventos de scroll/resize
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle para eventos frecuentes
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Detectar dispositivo móvil
    isMobile() {
        return window.innerWidth <= 768;
    },
    
    // Scroll suave a elemento
    scrollToElement(element, offset = 80) {
        const elementPosition = element.offsetTop - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
};

// ===== Inicialización =====
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Configuración de módulos
app.setupNavigation = () => navigation.init();
app.setupScrollEffects = () => scrollEffects.init();
app.setupForms = () => forms.init();
app.setupAnimations = () => animations.init();
app.setupMobileMenu = () => mobileMenu.init();

// Inicializar WhatsApp helper
document.addEventListener('DOMContentLoaded', () => {
    whatsapp.init();
});

// Optimizar resize y scroll con throttle
window.addEventListener('resize', utils.throttle(() => {
    console.log('Window resized');
}, 250));

// ===== Exports para uso externo =====
window.WildBreathing = {
    whatsapp,
    utils,
    navigation,
    forms
};

// ===== Service Worker (PWA ready) =====
if ('serviceWorker' in navigator) {
    // Descomentar cuando tengas un service worker
    // navigator.serviceWorker.register('/sw.js');
}

// ===== Analytics helper (preparado para Google Analytics) =====
window.trackEvent = function(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    console.log('Event tracked:', category, action, label);
};

// Tracking de clicks en CTAs
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary') || 
        e.target.classList.contains('btn-secondary')) {
        const buttonText = e.target.textContent.trim();
        trackEvent('CTA', 'click', buttonText);
    }
});
