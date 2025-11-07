// Koala-Kip Website - Enhanced Interactions
console.log('Koala-Kip website loaded');

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Mobile Navigation
    // ========================================
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    
    // Create mobile menu toggle button
    const mobileToggle = document.createElement('button');
    mobileToggle.className = 'mobile-menu-toggle';
    mobileToggle.setAttribute('aria-label', 'Toggle menu');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const navUl = nav.querySelector('ul');
    nav.insertBefore(mobileToggle, navUl);
    
    mobileToggle.addEventListener('click', function() {
        const isActive = navUl.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        mobileToggle.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    navUl.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            navUl.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && navUl.classList.contains('active')) {
            navUl.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    // ========================================
    // Sticky Header Scroll Effect
    // ========================================
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // ========================================
    // Sync MP3 with video play
    // ========================================
    const video = document.getElementById('kip-video');
    const audio = document.getElementById('kip-audio');

    if (video && audio) {
        video.addEventListener('play', function() {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Audio play failed:', e));
        });

        video.addEventListener('pause', function() {
            audio.pause();
        });

        video.addEventListener('ended', function() {
            audio.pause();
            audio.currentTime = 0;
        });
    }

    // ========================================
    // Intersection Observer for Animations
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all feature cards
    document.querySelectorAll('.feature').forEach(feature => {
        observer.observe(feature);
    });

    // Observe other animated elements
    document.querySelectorAll('.testimonial, .step, .trait').forEach(element => {
        observer.observe(element);
    });

    // ========================================
    // Micro-interactions: Button Ripple Effect
    // ========================================
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ========================================
    // Playful Logo Interaction
    // ========================================
    const logo = document.querySelector('.logo');
    if (logo) {
        let koalaEmojis = ['🐨', '🌿', '💚', '✨'];
        let currentIndex = 0;
        
        logo.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % koalaEmojis.length;
            const emoji = document.createElement('span');
            emoji.textContent = koalaEmojis[currentIndex];
            emoji.style.cssText = `
                position: fixed;
                left: ${logo.getBoundingClientRect().left + 20}px;
                top: ${logo.getBoundingClientRect().top}px;
                font-size: 24px;
                pointer-events: none;
                animation: floatUp 1.5s ease-out forwards;
                z-index: 9999;
            `;
            document.body.appendChild(emoji);
            setTimeout(() => emoji.remove(), 1500);
        });
    }

    // ========================================
    // Parallax Effect for Floating Leaves
    // ========================================
    const floatingElements = document.querySelectorAll('.floating-elements .leaf');
    if (floatingElements.length > 0) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            floatingElements.forEach((leaf, index) => {
                const speed = 0.5 + (index * 0.2);
                leaf.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
            });
        });
    }

    // ========================================
    // Testimonial Carousel with Fade Effect
    // ========================================
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (carouselTrack && slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;

        // Set first slide as active
        slides[0].classList.add('active');

        // Create dots if container exists
        if (dotsContainer) {
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('carousel-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        const dots = document.querySelectorAll('.carousel-dot');

        function updateCarousel() {
            // Remove active class from all slides
            slides.forEach(slide => slide.classList.remove('active'));
            // Add active class to current slide
            slides[currentSlide].classList.add('active');
            
            // Update dots if they exist
            if (dots.length > 0) {
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentSlide);
                });
            }
        }

        function goToSlide(index) {
            currentSlide = index;
            updateCarousel();
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }

        // Auto-rotate every 3 seconds
        setInterval(nextSlide, 3000);
    }
});
