
/* ==========================================
   OCTANEX — MAIN JAVASCRIPT
   Mathematics in Motion
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ----------------------------------
       1. LOADING SCREEN
    ---------------------------------- */

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loader) {
                loader.classList.add("loaded");
            }
            document.body.classList.add("page-loaded");
        }, 500);
    });

    // Fallback in case the load event has already fired.
    if (document.readyState === "complete" && loader) {
        loader.classList.add("loaded");
    }


    /* ----------------------------------
       2. MOBILE NAVIGATION
    ---------------------------------- */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });

        document.addEventListener("click", event => {
            const clickedInside =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            }
        });
    }


    /* ----------------------------------
       3. BACK TO TOP
    ---------------------------------- */

    const backToTop = document.querySelector(".back-to-top");

    const updateBackToTop = () => {
        if (!backToTop) return;

        if (window.scrollY > 450) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    };

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    if (backToTop) {
        backToTop.addEventListener("click", event => {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* ----------------------------------
       4. SCROLL REVEAL ANIMATIONS
    ---------------------------------- */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-grid, .unit-card, " +
        ".application-card, .research-banner, .team-banner"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }


    /* ----------------------------------
       5. NAVBAR SCROLL EFFECT
    ---------------------------------- */

    const navbar = document.querySelector(".navbar");

    const updateNavbar = () => {

        if (!navbar) return;

        if (window.scrollY > 35) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    };

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    /* ----------------------------------
       6. ACTIVE SECTION TRACKING
    ---------------------------------- */

    const sections = document.querySelectorAll("section[id]");
    const navigationItems = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if ("IntersectionObserver" in window && sections.length) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navigationItems.forEach(link => {

                        const target = link.getAttribute("href");

                        link.classList.toggle(
                            "active",
                            target === `#${currentId}`
                        );

                    });

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* ----------------------------------
       7. CARD HOVER DEPTH
    ---------------------------------- */

    const cards = document.querySelectorAll(
        ".unit-card, .application-card"
    );

    const canUseHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canUseHover && !prefersReducedMotion) {

        cards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);

            });

        });

    }


    /* ----------------------------------
       8. HERO VISUAL MOTION
    ---------------------------------- */

    const heroVisual = document.querySelector(".hero-visual");
    const engineCore = document.querySelector(".engine-core");

    if (
        heroVisual &&
        engineCore &&
        canUseHover &&
        !prefersReducedMotion
    ) {

        heroVisual.addEventListener("mousemove", event => {

            const rect = heroVisual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            engineCore.style.transform =
                `translate(${x * 12}px, ${y * 12}px)`;

        });

        heroVisual.addEventListener("mouseleave", () => {
            engineCore.style.transform = "translate(0, 0)";
        });

    }


    /* ----------------------------------
       9. SMOOTH ANCHOR NAVIGATION
    ---------------------------------- */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* ----------------------------------
       10. CURRENT YEAR
    ---------------------------------- */

    const yearElements = document.querySelectorAll("[data-year]");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    /* ----------------------------------
       11. CONSOLE IDENTITY
    ---------------------------------- */

    console.log(
        "%c OCTANEX ",
        "background:#ff6b24;color:#080909;font-size:20px;font-weight:bold;padding:8px 15px;"
    );

    console.log(
        "%c Mathematics in Motion",
        "color:#ff9a48;font-size:13px;"
    );

    console.log(
        "%c Mathematical Modelling & Computational Calculus for Fuel Systems",
        "color:#929994;font-size:11px;"
    );

});
