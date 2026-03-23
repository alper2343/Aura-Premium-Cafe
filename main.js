// Validate GSAP is loaded
if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.error("GSAP or ScrollTrigger is missing.");
} else {
    gsap.registerPlugin(ScrollTrigger);

    // ========== Navigation ==========
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('active'));
        });
    }

    // ========== Hero Animations ==========
    const tlHero = gsap.timeline({ defaults: { ease: "power4.out" } });

    tlHero
        .to(".hero-tag", { opacity: 1, y: 0, duration: 0.8 }, 0.2)
        .to(".hero-title", { opacity: 1, y: 0, duration: 1 }, 0.4)
        .to(".hero-subtitle", { opacity: 1, y: 0, duration: 0.8 }, 0.7)
        .to(".hero-buttons", { opacity: 1, y: 0, duration: 0.8 }, 0.9)
        .to(".hero-stats", { opacity: 1, y: 0, duration: 0.8 }, 1.1)
        .to(".phone-mockup", { opacity: 1, y: 0, rotateY: 0, duration: 1.2, ease: "back.out(1.4)" }, 0.5);

    // ========== Counter Animation ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    const animateCounters = () => {
        statNumbers.forEach(el => {
            const target = parseInt(el.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();

            const update = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(target * eased).toLocaleString('tr-TR');
                if (progress < 1) requestAnimationFrame(update);
            };
            requestAnimationFrame(update);
        });
    };

    ScrollTrigger.create({
        trigger: ".hero-stats",
        start: "top 80%",
        once: true,
        onEnter: animateCounters
    });

    // ========== Product Tabs ==========
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => {
                c.classList.remove('active');
                gsap.set(c, { opacity: 0, y: 20, display: "none" });
            });

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            targetContent.classList.add('active');
            gsap.set(targetContent, { display: "block" });

            gsap.to(targetContent, {
                opacity: 1, y: 0, duration: 0.6, ease: "power3.out"
            });

            // Animate product cards
            const cards = targetContent.querySelectorAll('.product-card');
            gsap.fromTo(cards,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.2)" }
            );
        });
    });

    // Initialize first tab animation
    ScrollTrigger.create({
        trigger: ".products-section",
        start: "top 70%",
        once: true,
        onEnter: () => {
            gsap.to("#tab-all", { opacity: 1, y: 0, duration: 0.6 });
            const cards = document.querySelectorAll('#tab-all .product-card');
            gsap.fromTo(cards,
                { opacity: 0, y: 40, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: "back.out(1.2)" }
            );
        }
    });

    // ========== Scroll Reveal Animations ==========
    // Brands
    gsap.fromTo('.brand-card',
        { opacity: 0, y: 30 },
        {
            scrollTrigger: {
                trigger: '.brands-section',
                start: 'top 70%',
                once: true
            },
            opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out"
        }
    );

    // Services
    gsap.fromTo('.service-card',
        { opacity: 0, y: 40 },
        {
            scrollTrigger: {
                trigger: '.services-section',
                start: 'top 70%',
                once: true
            },
            opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "back.out(1.3)"
        }
    );

    // Testimonials
    gsap.fromTo('.testimonial-card',
        { opacity: 0, y: 30 },
        {
            scrollTrigger: {
                trigger: '.testimonials-section',
                start: 'top 70%',
                once: true
            },
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out"
        }
    );

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.fromTo(header,
            { opacity: 0, y: 30 },
            {
                scrollTrigger: {
                    trigger: header,
                    start: 'top 80%',
                    once: true
                },
                opacity: 1, y: 0, duration: 0.8, ease: "power3.out"
            }
        );
    });

    // ========== Phone Mockup Floating Animation ==========
    gsap.to('.phone-mockup', {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}
