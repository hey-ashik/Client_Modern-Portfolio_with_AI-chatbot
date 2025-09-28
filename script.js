// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // ===================================
    // Animated Flip Titles (NEW)
    // ===================================
    function initializeFlipTitles() {
        const DURATION = 0.25;
        const STAGGER = 0.025;

        const animatedTitles = document.querySelectorAll('.animated-title');

        animatedTitles.forEach(title => {
            const text = title.textContent.trim();
            title.innerHTML = ''; // Clear the original text

            const createLayer = (className) => {
                const layer = document.createElement('div');
                layer.className = className;
                text.split('').forEach((char, index) => {
                    const span = document.createElement('span');
                    // Use non-breaking space for empty spaces to preserve them
                    span.textContent = char === ' ' ? '\u00A0' : char;
                    span.style.transitionDelay = `${STAGGER * index}s`;
                    layer.appendChild(span);
                });
                return layer;
            };

            const topLayer = createLayer('top-text');
            const bottomLayer = createLayer('bottom-text');

            title.appendChild(topLayer);
            title.appendChild(bottomLayer);
        });
    }

    initializeFlipTitles(); // Run the new function

    // ===================================
    // Mobile Navigation Toggle
    // ===================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (navLinks.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                }
            });
        });
    }

    // ===================================
    // Desktop "Slide Tab" Navigation
    // ===================================
    const navLinksContainer = document.querySelector('.nav-links');
    const navIndicator = document.querySelector('.nav-indicator');
    const navItems = document.querySelectorAll('.nav-links li');
    const homeLink = document.querySelector('.nav-links li a[href="#home"]');

    function positionIndicator(element) {
        if (element && navIndicator) {
            navIndicator.style.width = `${element.offsetWidth}px`;
            navIndicator.style.left = `${element.offsetLeft}px`;
        }
    }

    if (homeLink) {
        positionIndicator(homeLink.parentElement);
    }
    
    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => positionIndicator(item));
    });

    if (navLinksContainer && homeLink) {
        navLinksContainer.addEventListener('mouseleave', () => positionIndicator(homeLink.parentElement));
    }
    
    // ===================================
    // Mouse Image Trail Effect
    // ===================================
    const heroSection = document.getElementById('home');
    const imageContainer = document.getElementById('mouse-trail-container');
    
    if (heroSection && imageContainer) {
        const trailImages = Array.from({ length: 16 }, (_, i) => `https://picsum.photos/400/500?random=${i + 1}`);
        const renderImageBuffer = 50;
        const rotationRange = 25;
        let lastRenderPosition = { x: 0, y: 0 };
        let imageRenderCount = 0;
        let imageElements = [];

        trailImages.forEach((src, index) => {
            let img = document.createElement('img');
            img.src = src;
            img.className = 'mouse-trail-image';
            img.dataset.index = index;
            imageContainer.appendChild(img);
            imageElements.push(img);
        });

        const calculateDistance = (x1, y1, x2, y2) => {
            const deltaX = x2 - x1;
            const deltaY = y2 - y1;
            return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        };

        const renderNextImage = () => {
            const imageIndex = imageRenderCount % trailImages.length;
            const el = imageElements[imageIndex];

            el.style.top = `${lastRenderPosition.current.y}px`;
            el.style.left = `${lastRenderPosition.current.x}px`;
            el.style.zIndex = imageRenderCount.toString();

            const rotation = Math.random() * rotationRange;
            const signedRotation = imageIndex % 2 ? rotation : -rotation;

            el.style.transform = `translate(-50%, -50%) scale(0.8) rotate(0deg)`;
            el.style.opacity = '1';
            
            setTimeout(() => {
                el.style.transform = `translate(-50%, -50%) scale(1) rotate(${signedRotation}deg)`;
            }, 10);

            setTimeout(() => {
                el.style.opacity = '0';
            }, 2000);

            imageRenderCount++;
        };
        
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const distance = calculateDistance(clientX, clientY, lastRenderPosition.x, lastRenderPosition.y);

            if (distance >= renderImageBuffer) {
                lastRenderPosition = { x: clientX, y: clientY };
                lastRenderPosition.current = { x: clientX, y: clientY };
                renderNextImage();
            }
        });
    }

    // ===================================
    // Velocity Scroll Text Effect 1
    // ===================================
    const velocitySection = document.getElementById('velocity-section');
    const velocityText = document.getElementById('velocity-text');

    if (velocitySection && velocityText) {
        let lastScrollY = window.scrollY;
        let lastTimestamp = performance.now();
        let scrollVelocity = 0;
        let targetX = 0;
        let targetSkew = 0;
        let currentX = 0;
        let currentSkew = 0;

        const lerp = (start, end, factor) => start * (1 - factor) + end * factor;

        const update = () => {
            const now = performance.now();
            const timeDelta = now - lastTimestamp;
            const scrollDelta = window.scrollY - lastScrollY;
            scrollVelocity = scrollDelta / timeDelta;
            
            lastScrollY = window.scrollY;
            lastTimestamp = now;

            const sectionTop = velocitySection.offsetTop;
            const sectionHeight = velocitySection.offsetHeight;
            const viewportHeight = window.innerHeight;

            const scrollYProgress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / (sectionHeight - viewportHeight)));
            
            targetX = -4000 * scrollYProgress;
            targetSkew = scrollVelocity * 20;
            targetSkew = Math.max(-45, Math.min(45, targetSkew));

            currentX = lerp(currentX, targetX, 0.075);
            currentSkew = lerp(currentSkew, targetSkew, 0.075);
            
            velocityText.style.transform = `translateX(${currentX}px) skewX(${currentSkew}deg)`;
            requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
    }
    
    // ===================================
    // Velocity Scroll Text Effect 2
    // ===================================
    const velocitySection2 = document.getElementById('velocity-section-2');
    const velocityText2 = document.getElementById('velocity-text-2');

    if (velocitySection2 && velocityText2) {
        let lastScrollY2 = window.scrollY;
        let lastTimestamp2 = performance.now();
        let scrollVelocity2 = 0;
        let targetX2 = 0;
        let targetSkew2 = 0;
        let currentX2 = 0;
        let currentSkew2 = 0;

        const lerp2 = (start, end, factor) => start * (1 - factor) + end * factor;

        const update2 = () => {
            const now = performance.now();
            const timeDelta = now - lastTimestamp2;
            const scrollDelta = window.scrollY - lastScrollY2;
            scrollVelocity2 = scrollDelta / timeDelta;
            
            lastScrollY2 = window.scrollY;
            lastTimestamp2 = now;

            const sectionTop = velocitySection2.offsetTop;
            const sectionHeight = velocitySection2.offsetHeight;
            const viewportHeight = window.innerHeight;

            const scrollYProgress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / (sectionHeight - viewportHeight)));
            
            targetX2 = -2500 * scrollYProgress;
            targetSkew2 = scrollVelocity2 * 20;
            targetSkew2 = Math.max(-45, Math.min(45, targetSkew2));

            currentX2 = lerp2(currentX2, targetX2, 0.075);
            currentSkew2 = lerp2(currentSkew2, targetSkew2, 0.075);
            
            velocityText2.style.transform = `translateX(${currentX2}px) skewX(${currentSkew2}deg)`;
            requestAnimationFrame(update2);
        };
        requestAnimationFrame(update2);
    }

    // ===================================
    // Parallax Showcase Effect (NEW)
    // ===================================
    const parallaxShowcase = document.getElementById('parallax-showcase');
    const stickyElement = document.getElementById('parallax-sticky-element');
    const parallaxImages = document.querySelectorAll('.parallax-image');

    if (parallaxShowcase && stickyElement && parallaxImages.length > 0) {
        const updateParallax = () => {
            const sectionTop = parallaxShowcase.offsetTop;
            const sectionHeight = parallaxShowcase.offsetHeight;
            const viewportHeight = window.innerHeight;
            
            // Calculate scroll progress within the parallax section
            const scrollableHeight = sectionHeight - viewportHeight;
            const scrollYProgress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / scrollableHeight));
            
            // --- Animate the sticky background element ---
            const clipStart = 25;
            const clipEnd = 0;
            const clip1 = clipStart - (clipStart - clipEnd) * scrollYProgress;
            const clip2 = (100 - clipStart) + (clipStart - clipEnd) * scrollYProgress;
            
            const sizeStart = 170;
            const sizeEnd = 100;
            const backgroundSize = sizeStart - (sizeStart - sizeEnd) * scrollYProgress;
            
            stickyElement.style.clipPath = `polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;
            stickyElement.style.backgroundSize = `${backgroundSize}%`;
            
            // --- Animate the individual parallax images ---
            parallaxImages.forEach(img => {
                const startY = parseFloat(img.dataset.start || '0');
                const endY = parseFloat(img.dataset.end || '0');
                
                const translateY = startY + (endY - startY) * scrollYProgress;
                
                img.style.transform = `translateY(${translateY}px)`;
            });
        };
        
        // Initial call to set styles before scrolling
        updateParallax();
        // Update on scroll
        window.addEventListener('scroll', updateParallax);
    }

    // ===================================
    // Smooth scrolling for navigation links
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ===================================
    // Navbar background change on scroll
    // ===================================
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // ===================================
    // Gallery lightbox functionality
    // ===================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img && lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightbox.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    window.closeLightbox = function() {
        if (lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }
    };
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
    
    // ===================================
    // Contact form handling
    // ===================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            const submitBtn = this.querySelector('.submit-btn');

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            }
            
            // --- Validation ---
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields.', 'error');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                }
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address.', 'error');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                }
                return;
            }
            
            // --- Simulate Sending Email ---
            // In a real application, you would send this data to a server
            // or a third-party service like Formspree or EmailJS.
            try {
                // To use a service like Formspree, you would do this:
                /*
                const response = await fetch(this.action, {
                    method: this.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
                    this.reset();
                } else {
                    throw new Error('Network response was not ok.');
                }
                */

                // Simulating a delay for demonstration purposes
                await new Promise(resolve => setTimeout(resolve, 1500));

                // This is the simulation part. In reality, the 'fetch' block above would handle it.
                showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
                this.reset();
                console.log('Form submitted (simulation):', { name, email, subject, message });

            } catch (error) {
                showNotification('An error occurred. Please try again.', 'error');
                console.error('Form submission error:', error);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                }
            }
        });
    }
    
    // ===================================
    // Notification system
    // ===================================
    function showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');
        
        if (notification && notificationText) {
            notificationText.textContent = message;
            
            const icon = notification.querySelector('i');
            if (icon) {
                icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
                icon.style.color = type === 'success' ? '#4CAF50' : '#f44336';
            }
            
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);
        }
    }
    
    // ===================================
    // Intersection Observer for animations
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Exclude animated titles from this observer to prevent conflicts
    const animatedElements = document.querySelectorAll('.glass-card, .section-title:not(.animated-title)');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Console message
    console.log('%c Welcome to Sagor\'s Portfolio! ', 'background: #000; color: #fff; font-size: 16px; padding: 10px;');
    console.log('%c Feel free to explore and connect! ', 'background: #333; color: #fff; font-size: 14px; padding: 5px;');
});





/* AI Chatbot JS Codes */

document.addEventListener("DOMContentLoaded", function() {
            // Create super responsive toggle button
            const toggleBtn = document.createElement("div");
            toggleBtn.className = "moodle-chatbot-toggle";
            toggleBtn.setAttribute("role", "button");
            toggleBtn.setAttribute("tabindex", "0");
            toggleBtn.setAttribute("aria-label", "Open Moodle AI Assistant");
            toggleBtn.setAttribute("title", "Get help with your courses (Alt+A)");
            
            // Create enhanced icons with better scalability
            toggleBtn.innerHTML = `
                <svg class="toggle-icon chat" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1 23l6.71-1.97C9.02 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.38 0-2.63-.33-3.79-.91L4 20l.91-4.21C4.33 14.63 4 13.38 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/>
                    <circle cx="8.5" cy="12" r="1"/>
                    <circle cx="12" cy="12" r="1"/>
                    <circle cx="15.5" cy="12" r="1"/>
                </svg>
                <svg class="toggle-icon close" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>
                </svg>
            `;

            // Create super responsive chat window
            const chatWindow = document.createElement("div");
            chatWindow.className = "moodle-chatbot-window";
            chatWindow.setAttribute("role", "dialog");
            chatWindow.setAttribute("aria-label", "Moodle AI Assistant");
            chatWindow.innerHTML = `
                <div class="moodle-loading-overlay" role="status" aria-live="polite">
                    <div class="moodle-spinner" aria-hidden="true"></div>
                    <div class="moodle-loading-text">Connecting to AI Assistant...</div>
                    <div class="moodle-loading-subtitle">Preparing your personalized learning support across all devices</div>
                </div>
                <iframe class="moodle-chatbot-iframe" 
                        src="https://ashikii-totapakhi.hf.space/" 
                        title="Moodle AI Assistant Interface" 
                        loading="lazy"
                        allow="microphone; camera"
                        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
            `;

            // Add elements to DOM
            document.body.appendChild(toggleBtn);
            document.body.appendChild(chatWindow);

            // Get references
            const iframe = chatWindow.querySelector(".moodle-chatbot-iframe");
            const loadingOverlay = chatWindow.querySelector(".moodle-loading-overlay");

            // State management
            let isOpen = false;
            let isLoaded = false;

            // Device detection for enhanced responsiveness
            function getDeviceType() {
                const width = window.innerWidth;
                if (width < 576) return 'mobile';
                if (width < 992) return 'tablet';
                if (width < 1200) return 'laptop';
                return 'desktop';
            }

            // Enhanced toggle function with device-specific optimizations
            function toggleChat() {
                isOpen = !isOpen;
                const deviceType = getDeviceType();
                
                if (isOpen) {
                    chatWindow.classList.add("open");
                    toggleBtn.classList.add("active");
                    toggleBtn.setAttribute("aria-label", "Close Moodle AI Assistant");
                    toggleBtn.setAttribute("aria-expanded", "true");
                    document.body.classList.add("moodle-chatbot-active");
                    
                    // Device-specific focus management
                    setTimeout(() => {
                        if (deviceType === 'mobile') {
                            // On mobile, focus the iframe container instead
                            chatWindow.focus();
                        } else {
                            iframe.focus();
                        }
                    }, 350);
                    
                    // Prevent body scroll on mobile when chat is open
                    if (deviceType === 'mobile') {
                        document.body.style.overflow = 'hidden';
                    }
                    
                    // Analytics tracking
                    if (window.M && window.M.util) {
                        console.log(`Moodle AI Assistant opened on ${deviceType}`);
                    }
                    
                    // Custom event for integration
                    window.dispatchEvent(new CustomEvent('moodleChatbotOpened', { 
                        detail: { deviceType, timestamp: Date.now() }
                    }));
                    
                } else {
                    chatWindow.classList.remove("open");
                    toggleBtn.classList.remove("active");
                    toggleBtn.setAttribute("aria-label", "Open Moodle AI Assistant");
                    toggleBtn.setAttribute("aria-expanded", "false");
                    document.body.classList.remove("moodle-chatbot-active");
                    
                    // Restore body scroll
                    if (deviceType === 'mobile') {
                        document.body.style.overflow = '';
                    }
                    
                    // Return focus to toggle button
                    setTimeout(() => {
                        toggleBtn.focus();
                    }, 100);
                    
                    // Custom event for integration
                    window.dispatchEvent(new CustomEvent('moodleChatbotClosed', { 
                        detail: { deviceType, timestamp: Date.now() }
                    }));
                }
            }

            // Event listeners with enhanced mobile support
            toggleBtn.addEventListener("click", toggleChat);

            // Enhanced keyboard support
            toggleBtn.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleChat();
                }
            });

            // Global keyboard shortcuts with better mobile handling
            document.addEventListener("keydown", (e) => {
                // Escape to close
                if (e.key === "Escape" && isOpen) {
                    e.preventDefault();
                    toggleChat();
                }
                
                // Alt+A to open/close (desktop/tablet only)
                if (e.altKey && e.key === "a" && !e.ctrlKey && !e.metaKey) {
                    const deviceType = getDeviceType();
                    if (deviceType !== 'mobile') { // Skip on mobile for better UX
                        e.preventDefault();
                        toggleChat();
                    }
                }
            });

            // Enhanced iframe handling with robust error management
            let loadingTimeout;
            let retryCount = 0;
            const maxRetries = 3;
            
            function showLoadingTimeout() {
                if (!loadingOverlay.classList.contains('hidden')) {
                    loadingOverlay.innerHTML = `
                        <div style="color: var(--moodle-warning); font-size: clamp(24px, 5vw, 32px); margin-bottom: 1rem;">⚠️</div>
                        <div class="moodle-loading-text" style="color: var(--moodle-warning);">Loading Timeout</div>
                        <div class="moodle-loading-subtitle">The assistant is taking longer than expected to load</div>
                        <button onclick="window.location.reload()" 
                                style="margin-top: 1rem; padding: 0.75rem 1.5rem; background: var(--moodle-primary); color: white; border: none; border-radius: var(--border-radius-sm); cursor: pointer; font-size: 0.9rem; font-weight: 500; transition: var(--transition); box-shadow: var(--shadow-sm);"
                                onmouseover="this.style.background='var(--moodle-primary-hover)'; this.style.transform='translateY(-1px)'"
                                onmouseout="this.style.background='var(--moodle-primary)'; this.style.transform='none'">
                            Retry Connection
                        </button>
                    `;
                }
            }
            
            function showConnectionError() {
                loadingOverlay.innerHTML = `
                    <div style="color: var(--moodle-danger); font-size: clamp(24px, 5vw, 32px); margin-bottom: 1rem;">🔌</div>
                    <div class="moodle-loading-text" style="color: var(--moodle-danger);">Connection Error</div>
                    <div class="moodle-loading-subtitle">Unable to load the AI assistant. Please check your internet connection.</div>
                    <div style="display: flex; gap: 0.75rem; margin-top: 1rem; flex-wrap: wrap; justify-content: center;">
                        <button onclick="location.reload()" 
                                style="padding: 0.75rem 1.5rem; background: var(--moodle-primary); color: white; border: none; border-radius: var(--border-radius-sm); cursor: pointer; font-size: 0.9rem; font-weight: 500; transition: var(--transition); box-shadow: var(--shadow-sm);"
                                onmouseover="this.style.background='var(--moodle-primary-hover)'; this.style.transform='translateY(-1px)'"
                                onmouseout="this.style.background='var(--moodle-primary)'; this.style.transform='none'">
                            Retry
                        </button>
                        <button onclick="window.open('https://ashikii-totapakhi.hf.space/', '_blank')" 
                                style="padding: 0.75rem 1.5rem; background: transparent; color: var(--moodle-text); border: 2px solid var(--moodle-border); border-radius: var(--border-radius-sm); cursor: pointer; font-size: 0.9rem; font-weight: 500; transition: var(--transition);"
                                onmouseover="this.style.borderColor='var(--moodle-primary)'; this.style.color='var(--moodle-primary)'"
                                onmouseout="this.style.borderColor='var(--moodle-border)'; this.style.color='var(--moodle-text)'">
                            Open Direct
                        </button>
                    </div>
                `;
            }
            
            // Set loading timeout with device-specific timing
            const getTimeoutDuration = () => {
                const deviceType = getDeviceType();
                return deviceType === 'mobile' ? 15000 : 10000; // Longer timeout on mobile
            };
            
            loadingTimeout = setTimeout(showLoadingTimeout, getTimeoutDuration());
            
            // Enhanced iframe load handling
            iframe.addEventListener("load", () => {
                clearTimeout(loadingTimeout);
                isLoaded = true;
                
                setTimeout(() => {
                    loadingOverlay.classList.add("hidden");
                    
                    // Post message with enhanced context
                    try {
                        const deviceType = getDeviceType();
                        iframe.contentWindow.postMessage({
                            type: 'moodle_context',
                            platform: 'moodle',
                            device: deviceType,
                            screenSize: {
                                width: window.innerWidth,
                                height: window.innerHeight
                            },
                            user: window.M?.cfg?.sesskey ? 'authenticated' : 'guest',
                            theme: document.body.className.includes('theme-') ? 
                                   document.body.className.match(/theme-[\w-]+/)?.[0] : 'default',
                            timestamp: Date.now()
                        }, '*');
                    } catch (e) {
                        console.log("Cross-origin iframe communication not available");
                    }
                }, 800);
            });

            // Enhanced error handling
            iframe.addEventListener("error", () => {
                clearTimeout(loadingTimeout);
                showConnectionError();
            });
            
            // Fallback timeout - force hide loading after extended period
            setTimeout(() => {
                if (!loadingOverlay.classList.contains('hidden') && !isLoaded) {
                    console.log("Forcing loading overlay to hide after extended timeout");
                    loadingOverlay.classList.add("hidden");
                }
            }, 20000);

            // Dynamic theme adaptation with MutationObserver
            function adaptToMoodleTheme() {
                const body = document.body;
                const computedStyle = getComputedStyle(body);
                
                // Check for Moodle themes
                if (body.classList.contains('theme-boost')) {
                    document.documentElement.style.setProperty('--spacing-lg', '28px');
                } else if (body.classList.contains('theme-classic')) {
                    document.documentElement.style.setProperty('--spacing-lg', '20px');
                } else if (body.classList.contains('theme-moove')) {
                    document.documentElement.style.setProperty('--spacing-lg', '24px');
                }
                
                // Adapt to custom Moodle colors if available
                const moodlePrimary = computedStyle.getPropertyValue('--primary') || 
                                     computedStyle.getPropertyValue('--brand-primary');
                if (moodlePrimary && moodlePrimary.trim()) {
                    document.documentElement.style.setProperty('--moodle-primary', moodlePrimary.trim());
                }
            }

            // Responsive resize handler with debouncing
            let resizeTimeout;
            function handleResize() {
                clearTimeout(resizeTimeout);
                resizeTimeout = setTimeout(() => {
                    const deviceType = getDeviceType();
                    
                    // Adjust chat window size based on new dimensions
                    if (isOpen && deviceType === 'mobile') {
                        // Re-apply mobile styles if needed
                        document.body.style.overflow = 'hidden';
                        
                        // Dynamic height calculation for mobile devices
                        const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
                        const screenHeight = screen.height;
                        const heightDifference = screenHeight - viewportHeight;
                        
                        // Adjust chat window height based on keyboard/URL bar visibility
                        if (heightDifference > 150) {
                            // Keyboard is likely open or URL bar is visible
                            chatWindow.style.height = `calc(${viewportHeight}px - 100px)`;
                            chatWindow.style.maxHeight = `calc(${viewportHeight}px - 80px)`;
                        } else {
                            // Normal view
                            const safeHeight = Math.min(viewportHeight - 180, window.innerHeight - 180);
                            chatWindow.style.height = `${safeHeight}px`;
                            chatWindow.style.maxHeight = `${safeHeight + 20}px`;
                        }
                    } else if (isOpen) {
                        document.body.style.overflow = '';
                        // Reset height for non-mobile devices
                        chatWindow.style.height = '';
                        chatWindow.style.maxHeight = '';
                    }
                    
                    // Custom event for responsive changes
                    window.dispatchEvent(new CustomEvent('moodleChatbotResize', { 
                        detail: { 
                            deviceType, 
                            dimensions: { 
                                width: window.innerWidth, 
                                height: window.innerHeight,
                                visualHeight: window.visualViewport ? window.visualViewport.height : window.innerHeight
                            }
                        }
                    }));
                }, 150);
            }

            // Enhanced orientation change handler
            function handleOrientationChange() {
                setTimeout(() => {
                    handleResize();
                    
                    // Force recalculation of chat window position and size
                    if (isOpen) {
                        const deviceType = getDeviceType();
                        if (deviceType === 'mobile') {
                            // Recalculate for mobile after orientation change
                            const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
                            const safeHeight = Math.max(280, viewportHeight - 180);
                            chatWindow.style.height = `${safeHeight}px`;
                            chatWindow.style.maxHeight = `${safeHeight + 20}px`;
                        }
                        chatWindow.style.transform = 'translateY(0) translateX(0) scale(1)';
                    }
                }, 500); // Delay to allow for orientation change completion
            }

            // Visual Viewport API support for better mobile handling
            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', () => {
                    if (isOpen && getDeviceType() === 'mobile') {
                        handleResize();
                    }
                });
            }

            // Event listeners for responsive behavior
            window.addEventListener('resize', handleResize);
            window.addEventListener('orientationchange', handleOrientationChange);
            
            // MutationObserver for theme changes
            const themeObserver = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        adaptToMoodleTheme();
                    }
                });
            });
            
            themeObserver.observe(document.body, { 
                attributes: true, 
                attributeFilter: ['class'] 
            });

            // Initialize theme adaptation
            adaptToMoodleTheme();
            
            // Intersection Observer for performance optimization
            const chatObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && isOpen && !isLoaded) {
                        // Chat is visible and opened, prioritize loading
                        iframe.loading = "eager";
                    }
                });
            });
            
            chatObserver.observe(chatWindow);
            
            // Service Worker registration for offline support (if available)
            if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
                navigator.serviceWorker.register('/sw.js').then(() => {
                    console.log('Service Worker registered for offline support');
                }).catch(() => {
                    // Silent fail - offline support not critical
                });
            }
            
            // Performance monitoring
            if ('PerformanceObserver' in window) {
                const perfObserver = new PerformanceObserver((list) => {
                    list.getEntries().forEach((entry) => {
                        if (entry.name.includes('chatbot') || entry.name.includes('assistant')) {
                            console.log(`Performance: ${entry.name} took ${entry.duration}ms`);
                        }
                    });
                });
                
                try {
                    perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
                } catch (e) {
                    // Silent fail - performance monitoring not critical
                }
            }
            
            // Cleanup function for memory management
            window.moodleChatbotCleanup = function() {
                clearTimeout(loadingTimeout);
                clearTimeout(resizeTimeout);
                window.removeEventListener('resize', handleResize);
                window.removeEventListener('orientationchange', handleOrientationChange);
                if (window.visualViewport) {
                    window.visualViewport.removeEventListener('resize', handleResize);
                }
                themeObserver.disconnect();
                chatObserver.disconnect();
                if (perfObserver) perfObserver.disconnect();
            };
            
            // Initialize performance mark
            if ('performance' in window && performance.mark) {
                performance.mark('moodle-chatbot-initialized');
            }
            
            console.log('Moodle AI Chatbot initialized successfully with mobile height fixes');
        });

        // Global utility functions for integration
        window.MoodleChatbot = {
            open: () => {
                const toggleBtn = document.querySelector('.moodle-chatbot-toggle');
                if (toggleBtn && !toggleBtn.classList.contains('active')) {
                    toggleBtn.click();
                }
            },
            close: () => {
                const toggleBtn = document.querySelector('.moodle-chatbot-toggle');
                if (toggleBtn && toggleBtn.classList.contains('active')) {
                    toggleBtn.click();
                }
            },
            isOpen: () => {
                const toggleBtn = document.querySelector('.moodle-chatbot-toggle');
                return toggleBtn ? toggleBtn.classList.contains('active') : false;
            },
            getDeviceType: () => {
                const width = window.innerWidth;
                if (width < 576) return 'mobile';
                if (width < 992) return 'tablet';
                if (width < 1200) return 'laptop';
                return 'desktop';
            }
        };