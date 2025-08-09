// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades cuando el DOM esté listo
    initSmoothScroll();
    initScrollAnimations();
    initMobileMenu();
    initContactForm();
    initHeaderScroll();
    initPortfolioHover();
});

// ===== NAVEGACIÓN SUAVE (SMOOTH SCROLL) =====
function initSmoothScroll() {
    // Seleccionar todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link, .btn-primary[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener el ID de la sección objetivo
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calcular la posición considerando el header fijo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                // Scroll suave hacia la sección
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });
}

// ===== ANIMACIONES AL HACER SCROLL =====
function initScrollAnimations() {
    // Configurar el Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregar clase de animación cuando el elemento es visible
                entry.target.classList.add('fade-in-up');
                
                // Opcional: dejar de observar el elemento después de animarlo
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elementos que se animarán al aparecer en pantalla
    const animatedElements = document.querySelectorAll(`
        .hero-content,
        .hero-image,
        .about-text,
        .about-image,
        .skills,
        .portfolio-item,
        .testimonial-item,
        .contact-info,
        .contact-form
    `);
    
    // Inicialmente ocultar elementos y observarlos
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// ===== MENÚ MÓVIL =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-menu .nav-link');
    
    if (hamburger && mobileMenu && mobileMenuOverlay) {
        // Toggle menu when hamburger is clicked
        hamburger.addEventListener('click', function() {
            toggleMobileMenu();
        });
        
        // Close menu when overlay is clicked
        mobileMenuOverlay.addEventListener('click', function() {
            closeMobileMenu();
        });
        
        // Close menu when a nav link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMobileMenu();
            });
        });
        
        // Close menu with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }
}

function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('.form-input, .form-textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

// Handle form submission (Demo Only - No Real Submission)
async function handleFormSubmission(form) {
    const submitBtn = form.querySelector('.form-submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const successMessage = document.getElementById('form-success');
    const errorMessage = document.getElementById('form-error');
    
    // Validate all fields before submission
    const isValid = validateForm(form);
    if (!isValid) {
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
    
    // Simulate processing time for demo
    setTimeout(() => {
        // Show demo success message
        successMessage.style.display = 'block';
        form.reset();
        clearAllErrors();
        
        // Scroll to success message
        successMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
        
    }, 2000); // 2 second delay to simulate processing
}

// Validate entire form
function validateForm(form) {
    const nameField = form.querySelector('#name');
    const emailField = form.querySelector('#email');
    const messageField = form.querySelector('#message');
    
    let isValid = true;
    
    // Validate name
    if (!validateField(nameField)) {
        isValid = false;
    }
    
    // Validate email
    if (!validateField(emailField)) {
        isValid = false;
    }
    
    // Validate message
    if (!validateField(messageField)) {
        isValid = false;
    }
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    // Clear previous error
    clearFieldError(field);
    
    // Check if field is empty
    if (!fieldValue) {
        showFieldError(field, 'Este campo es obligatorio');
        return false;
    }
    
    // Specific validations
    switch (fieldName) {
        case 'name':
            if (fieldValue.length < 2) {
                showFieldError(field, 'El nombre debe tener al menos 2 caracteres');
                return false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(fieldValue)) {
                showFieldError(field, 'Por favor, ingresa un email válido');
                return false;
            }
            break;
            
        case 'message':
            if (fieldValue.length < 10) {
                showFieldError(field, 'El mensaje debe tener al menos 10 caracteres');
                return false;
            }
            break;
    }
    
    return true;
}

// Show field error
function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    field.classList.add('error');
}

// Clear field error
function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
    }
    field.classList.remove('error');
}

// Clear all form errors
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    const inputElements = document.querySelectorAll('.form-input, .form-textarea');
    
    errorElements.forEach(error => {
        error.style.display = 'none';
        error.textContent = '';
    });
    
    inputElements.forEach(input => {
        input.classList.remove('error');
    });
}

// ===== EFECTOS DEL HEADER AL HACER SCROLL =====
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // Cambiar opacidad del header según el scroll
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
        }
        
        // Ocultar/mostrar header en scroll (opcional)
        /*
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        */
        
        lastScrollY = currentScrollY;
    });
}

// ===== EFECTOS HOVER EN PORTAFOLIO =====
function initPortfolioHover() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        const overlay = item.querySelector('.portfolio-overlay');
        
        item.addEventListener('mouseenter', function() {
            // Efecto de zoom sutil en la imagen
            const placeholder = this.querySelector('.portfolio-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1.05)';
                placeholder.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            // Restaurar escala original
            const placeholder = this.querySelector('.portfolio-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1)';
            }
        });
        
        // Efecto de clic (opcional para futuras funcionalidades)
        item.addEventListener('click', function() {
            // Aquí podrías agregar funcionalidad para abrir un modal
            // o navegar a una página de detalles del proyecto
            console.log('Proyecto clickeado:', this.querySelector('.portfolio-title').textContent);
        });
    });
}

// ===== UTILIDADES ADICIONALES =====

// Función para detectar si un elemento está en el viewport
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Función para agregar clase con delay (útil para animaciones escalonadas)
function addClassWithDelay(elements, className, delay = 100) {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add(className);
        }, index * delay);
    });
}

// Función para manejar resize de ventana
window.addEventListener('resize', function() {
    // Cerrar menú móvil si se cambia a desktop
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
});

// ===== ANIMACIONES ADICIONALES =====

// Agregar animación de pulso a botones importantes
function addPulseToButtons() {
    const primaryButtons = document.querySelectorAll('.btn-primary');
    
    primaryButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('pulse');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('pulse');
        });
    });
}

// Inicializar animaciones adicionales después de que todo esté cargado
window.addEventListener('load', function() {
    addPulseToButtons();
    
    // Animar elementos del hero con delay
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero-content > *');
        addClassWithDelay(heroElements, 'fade-in-up', 200);
    }, 500);
});

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
    // En producción, aquí podrías enviar errores a un servicio de monitoreo
});

// ===== ACCESIBILIDAD =====

// Mejorar navegación por teclado
document.addEventListener('keydown', function(e) {
    // Cerrar menú móvil con Escape
    if (e.key === 'Escape') {
        closeMobileMenu();
    }
    
    // Navegación por teclado en el portafolio
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('portfolio-item')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Agregar atributos de accesibilidad dinámicamente
function enhanceAccessibility() {
    // Hacer elementos del portafolio focusables
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Ver detalles del proyecto ${index + 1}`);
    });
    
    // Mejorar formulario
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    formInputs.forEach(input => {
        input.setAttribute('aria-required', 'true');
    });
}

// Ejecutar mejoras de accesibilidad
document.addEventListener('DOMContentLoaded', enhanceAccessibility);
