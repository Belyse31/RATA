// ============================================
// Mobile Menu Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = navMenu.contains(event.target) || 
                                 mobileMenuToggle.contains(event.target);
            
            if (!isClickInside && navMenu.classList.contains('active')) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            }
        });
    }
});

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Calculate offset for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ============================================
// Header Scroll Effect
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    
    if (header) {
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        }, { passive: true });
    }
});

// ============================================
// Intersection Observer for Animations
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        return; // Skip animations if user prefers reduced motion
    }
    
    // Create intersection observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    const animateElements = document.querySelectorAll(`
        .program-card,
        .testimonial-card,
        .mv-card,
        .value-item,
        .lab-card,
        .tech-lab-text,
        .tech-lab-visual
    `);
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add fade-in class styles
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// ============================================
// Program Cards Hover Effect Enhancement
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ============================================
// Hero Slideshow
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.querySelector('.hero-slide-btn.prev');
    const nextBtn = document.querySelector('.hero-slide-btn.next');
    let currentSlide = 0;
    let slideshowInterval;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (heroSlides.length === 0) return;

    function showSlide(index) {
        heroSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        
        heroDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
            dot.setAttribute('aria-selected', i === index);
        });
        
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % heroSlides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
        showSlide(prev);
    }

    function startSlideshow() {
        if (prefersReducedMotion) return;
        slideshowInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideshow() {
        if (slideshowInterval) {
            clearInterval(slideshowInterval);
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideshow();
            nextSlide();
            startSlideshow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideshow();
            prevSlide();
            startSlideshow();
        });
    }

    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopSlideshow();
            showSlide(index);
            startSlideshow();
        });
    });

    // Start auto-play
    startSlideshow();

    // Pause on hover
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopSlideshow);
        heroSection.addEventListener('mouseleave', startSlideshow);
    }
});

// ============================================
// Partners Carousel
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const partnersCarousel = document.querySelector('.partners-carousel');
    const prevBtn = document.querySelector('.partner-carousel-btn.prev');
    const nextBtn = document.querySelector('.partner-carousel-btn.next');
    
    if (!partnersCarousel) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollAmount = 250;
    let partnersInterval;

    function scrollPartners() {
        const maxScroll = partnersCarousel.scrollWidth - partnersCarousel.clientWidth;
        const currentScroll = partnersCarousel.scrollLeft;
        
        if (currentScroll >= maxScroll - 10) {
            // Reset to beginning when reaching the end
            partnersCarousel.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            partnersCarousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    }

    function startPartnersAutoScroll() {
        if (prefersReducedMotion) return;
        partnersInterval = setInterval(scrollPartners, 3000); // Auto-scroll every 3 seconds
    }

    function stopPartnersAutoScroll() {
        if (partnersInterval) {
            clearInterval(partnersInterval);
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopPartnersAutoScroll();
            scrollPartners();
            // Restart after a delay
            setTimeout(startPartnersAutoScroll, 4000);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopPartnersAutoScroll();
            partnersCarousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
            // Restart after a delay
            setTimeout(startPartnersAutoScroll, 4000);
        });
    }

    // Start auto-scroll
    startPartnersAutoScroll();

    // Pause on hover
    const partnersSection = document.querySelector('.partners-section');
    if (partnersSection) {
        partnersSection.addEventListener('mouseenter', stopPartnersAutoScroll);
        partnersSection.addEventListener('mouseleave', startPartnersAutoScroll);
    }
});

// ============================================
// Testimonials Carousel
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    const prevBtn = document.querySelector('.testimonial-carousel-btn.prev');
    const nextBtn = document.querySelector('.testimonial-carousel-btn.next');
    let currentTestimonial = 0;
    let testimonialInterval;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (testimonialCards.length === 0) return;

    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
        
        testimonialDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
            dot.setAttribute('aria-selected', i === index);
        });
        
        currentTestimonial = index;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(next);
    }

    function prevTestimonial() {
        const prev = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prev);
    }

    function startTestimonialSlideshow() {
        if (prefersReducedMotion) return;
        testimonialInterval = setInterval(nextTestimonial, 6000);
    }

    function stopTestimonialSlideshow() {
        if (testimonialInterval) {
            clearInterval(testimonialInterval);
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopTestimonialSlideshow();
            nextTestimonial();
            startTestimonialSlideshow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopTestimonialSlideshow();
            prevTestimonial();
            startTestimonialSlideshow();
        });
    }

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopTestimonialSlideshow();
            showTestimonial(index);
            startTestimonialSlideshow();
        });
    });

    // Start auto-play
    startTestimonialSlideshow();

    // Pause on hover
    const testimonialsSection = document.querySelector('.testimonials-section');
    if (testimonialsSection) {
        testimonialsSection.addEventListener('mouseenter', stopTestimonialSlideshow);
        testimonialsSection.addEventListener('mouseleave', startTestimonialSlideshow);
    }
});

// ============================================
// Form Handling (for future contact/donate forms)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Placeholder for form handling
    const contactButtons = document.querySelectorAll('a[href="#contact"]');
    
    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Could open a modal or scroll to contact form
            console.log('Contact form action triggered');
        });
    });
    
    const donateButtons = document.querySelectorAll('a[href="#donate"]');
    
    donateButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Could open donation modal or redirect
            console.log('Donate action triggered');
        });
    });
});

// ============================================
// Accessibility: Keyboard Navigation
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Ensure all interactive elements are keyboard accessible
    const interactiveElements = document.querySelectorAll('a, button, [tabindex]');
    
    interactiveElements.forEach(element => {
        // Add keyboard event listeners if needed
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                if (this.tagName === 'A' && this.getAttribute('href') !== '#') {
                    // Link will naturally handle Enter key
                    return;
                }
                
                if (this.tagName === 'BUTTON' || this.getAttribute('role') === 'button') {
                    e.preventDefault();
                    this.click();
                }
            }
        });
    });
});

// ============================================
// Scroll to Top Button (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button
    const scrollTopButton = document.createElement('button');
    scrollTopButton.innerHTML = '↑';
    scrollTopButton.className = 'scroll-to-top';
    scrollTopButton.setAttribute('aria-label', 'Scroll to top');
    scrollTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(scrollTopButton);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopButton.style.opacity = '1';
            scrollTopButton.style.visibility = 'visible';
        } else {
            scrollTopButton.style.opacity = '0';
            scrollTopButton.style.visibility = 'hidden';
        }
    }, { passive: true });
    
    // Scroll to top on click
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
    });
    
    scrollTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
});

// ============================================
// Lazy Loading Images (if images are added later)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for browsers that don't support native lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
});

// ============================================
// Error Handling
// ============================================
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to log this to an error tracking service
});

// ============================================
// Performance Monitoring (optional)
// ============================================
window.addEventListener('load', function() {
    if ('performance' in window) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    }
});

