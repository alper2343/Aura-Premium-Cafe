// Validate GSAP is loaded
if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.error("GSAP or ScrollTrigger is missing.");
} else {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Navigation Scroll Effect
    const nav = document.querySelector('.nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 1. Hero Reveal Animation (Page Load)
    const tlHero = gsap.timeline({ defaults: { ease: "power4.out" } });

    tlHero.to(".hero-image", {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 2.5,
        filter: "drop-shadow(0 0 20px rgba(200,169,110,0.2))"
    })
    // Title split simulation
    .to(".hero-title .char", {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 1
    }, "-=1.5")
    .to(".hero-subtitle", {
        opacity: 1,
        y: 0,
        duration: 1
    }, "-=0.8")
    .to(".hero .btn-ghost", {
        opacity: 1,
        duration: 0.5
    }, "-=0.5");


    // Helper for title splitting if not using SplitText (vanilla fallback)
    const title = document.querySelector('.hero-title');
    if (title) {
        const text = title.textContent;
        title.innerHTML = "";
        text.split("").forEach(char => {
            const span = document.createElement("span");
            span.textContent = char === " " ? "\u00A0" : char;
            span.className = "char";
            // Initial state set in CSS, but GSAP takes over
            title.appendChild(span);
        });
        
        // Restart animation since we just injected spans
        tlHero.restart();
    }


    // 2. Craft Section - Apple Style Scroll Reveal
    // Pin the image and scale it up drastically as if moving *into* the bean
    const craftSection = document.querySelector('.craft-container');
    const craftImage = document.querySelector('.craft-image');

    gsap.to(craftImage, {
        scrollTrigger: {
            trigger: craftSection,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,    // Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
            pin: ".craft-image-wrapper", // Pin the image wrapper
        },
        scale: 3.5, // Extreme zoom
        opacity: 0.8,
        filter: "drop-shadow(0 50px 100px rgba(0,0,0,0.8))",
        ease: "none"
    });

    // Fade in descriptive texts while scrolling through the pinned section
    const floatTexts = gsap.utils.toArray('.floating-word');
    
    // Calculate equal scroll segments for text reveals
    const segment = 100 / (floatTexts.length + 1);

    floatTexts.forEach((text, i) => {
        gsap.fromTo(text, 
            { opacity: 0, x: i % 2 === 0 ? -100 : 100 },
            {
                scrollTrigger: {
                    trigger: craftSection,
                    start: `${segment * (i + 1)}% center`,
                    end: `${segment * (i + 1.5)}% center`,
                    scrub: true
                },
                opacity: 0.15,
                x: 0,
                ease: "power2.out"
            }
        );
        
        // Fade them back out
        gsap.to(text, {
            scrollTrigger: {
                trigger: craftSection,
                start: `${segment * (i + 1.8)}% center`,
                end: `${segment * (i + 2.2)}% center`,
                scrub: true
            },
            opacity: 0,
            y: -50,
            ease: "power2.in"
        });
    });


    // 3. Atmosphere Parallax
    gsap.to(".parallax-bg", {
        scrollTrigger: {
            trigger: ".atmosphere",
            start: "top bottom", // Top of atmosphere hits bottom of viewport
            end: "bottom top",   // Bottom of atmosphere hits top of viewport
            scrub: true
        },
        y: "20%", // Move image down slightly while scrolling past
        ease: "none"
    });

    // Fade in Atmospheric text
    gsap.from(".atm-card", {
        scrollTrigger: {
            trigger: ".atmosphere",
            start: "top center",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out"
    });

    // 4. Menu Tabs Interaction & Animation
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => {
                c.classList.remove('active');
                gsap.set(c, { opacity: 0, y: 20, display: "none" }); // Reset GSAP properties
            });

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding content
            const targetId = btn.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            targetContent.classList.add('active');
            gsap.set(targetContent, { display: "block" });
            
            // Animate in
            gsap.to(targetContent, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            // Animate the images inside the new tab
            const images = targetContent.querySelectorAll('.menu-float-img');
            gsap.fromTo(images, 
                { opacity: 0, scale: 0.8, y: 50 },
                { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.2, ease: "back.out(1.7)" }
            );
        });
    });

    // Initialize first tab animation on scroll into view
    ScrollTrigger.create({
        trigger: ".menu-section",
        start: "top center",
        once: true,
        onEnter: () => {
            gsap.to("#tab-breakfast", { opacity: 1, y: 0, duration: 0.8 });
            gsap.fromTo("#tab-breakfast .menu-float-img", 
                { opacity: 0, scale: 0.8, y: 50 },
                { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.2, ease: "back.out(1.7)" }
            );
        }
    });
}
