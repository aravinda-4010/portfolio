// =====================================================
// ================= PAGE LOADER =======================
// =====================================================

window.addEventListener("load", function () {

    document.body.classList.add("loaded");

});


// =====================================================
// ================= SCROLL REVEAL =====================
// =====================================================

const revealElements = document.querySelectorAll(
    ".philosophy, .projects, .experience, .technologies, .contact"
);

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },

    {
        threshold: 0.15
    }

);

revealElements.forEach(function (element) {

    observer.observe(element);

});


// =====================================================
// ============== PROJECT IMAGE MOVEMENT ==============
// =====================================================

const projectImages =
    document.querySelectorAll(".project-image img");


window.addEventListener("scroll", function () {

    projectImages.forEach(function (image) {

        const rect =
            image.getBoundingClientRect();

        const windowHeight =
            window.innerHeight;

        if (
            rect.top < windowHeight &&
            rect.bottom > 0
        ) {

            const position =
                (windowHeight - rect.top) /
                (windowHeight + rect.height);

            const movement =
                (position - 0.5) * 25;

            image.style.transform =
                `scale(1.05) translateY(${movement}px)`;

        }

    });

});


// =====================================================
// ============== PHILOSOPHY PARALLAX =================
// =====================================================

const philosophyImage =
    document.querySelector(".philosophy-image img");


window.addEventListener("scroll", function () {

    if (!philosophyImage) return;

    const rect =
        philosophyImage.getBoundingClientRect();

    const screenHeight =
        window.innerHeight;

    if (
        rect.top < screenHeight &&
        rect.bottom > 0
    ) {

        const progress =
            (screenHeight - rect.top) /
            (screenHeight + rect.height);

        const movement =
            (progress - 0.5) * 30;

        philosophyImage.style.transform =
            `scale(1.08) translateY(${movement}px)`;

    }

});


// =====================================================
// ================= PROJECT HOVER ====================
// =====================================================

const projects =
    document.querySelectorAll(".project");


projects.forEach(function (project) {

    project.addEventListener(
        "mouseenter",
        function () {

            project.style.cursor = "pointer";

        }
    );

});


// =====================================================
// ================= BACK TO TOP ======================
// =====================================================

const backTop =
    document.getElementById("backTop");


if (backTop) {

    backTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// =====================================================
// ======================= MENU =======================
// =====================================================

const menuBtn =
    document.getElementById("menuBtn");

const menuOverlay =
    document.getElementById("menuOverlay");

const closeMenu =
    document.getElementById("closeMenu");


// =====================================================
// ==================== OPEN MENU =====================
// =====================================================

if (menuBtn && menuOverlay) {

    menuBtn.addEventListener("click", function () {

        menuOverlay.classList.add("active");

        document.body.classList.add("menu-open");

    });

}


// =====================================================
// ==================== CLOSE MENU ====================
// =====================================================

if (closeMenu && menuOverlay) {

    closeMenu.addEventListener("click", function () {

        menuOverlay.classList.remove("active");

        document.body.classList.remove("menu-open");

    });

}


// =====================================================
// ================ MENU LINK CLICK ==================
// =====================================================

const menuLinks =
    document.querySelectorAll(".menu-links a");


menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        menuOverlay.classList.remove("active");

        document.body.classList.remove("menu-open");

    });

});


// =====================================================
// ================= ESC KEY CLOSE ===================
// =====================================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (menuOverlay) {

            menuOverlay.classList.remove("active");

        }

        document.body.classList.remove("menu-open");

    }

});


// =====================================================
// ============== CLICK OUTSIDE MENU =================
// =====================================================

if (menuOverlay) {

    menuOverlay.addEventListener("click", function (event) {

        if (event.target === menuOverlay) {

            menuOverlay.classList.remove("active");

            document.body.classList.remove("menu-open");

        }

    });

}


// =====================================================
// ================= CONTACT LINKS ====================
// =====================================================

const contactLinks =
    document.querySelectorAll(".contact-links a");


contactLinks.forEach(function (link) {

    link.addEventListener("mouseenter", function () {

        link.style.cursor = "pointer";

    });

});


// ================= ABOUT FADE IN =================

const aboutSection = document.querySelector(".philosophy");
const aboutImage = document.querySelector(".philosophy-image");

if (aboutSection && aboutImage) {

    // Initially image hidden
    aboutImage.classList.remove("image-show");

    const aboutObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    // About section screen-ku vandha mattum image show
                    aboutImage.classList.add("image-show");

                    // Once shown, observer stop
                    aboutObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.20
        }
    );

    aboutObserver.observe(aboutSection);
}