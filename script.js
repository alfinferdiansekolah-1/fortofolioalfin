
// =====================================
// MENU RESPONSIVE
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function closeNavMenu(restoreFocus = false) {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    if (restoreFocus) {
        menuToggle.focus();
    }
}

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

// Tutup menu ketika link diklik
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        closeNavMenu();
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
        closeNavMenu(true);
    }
});

document.addEventListener("pointerdown", event => {
    const target = event.target;

    if (
        navMenu.classList.contains("active") &&
        target instanceof Node &&
        !navMenu.contains(target) &&
        !menuToggle.contains(target)
    ) {
        closeNavMenu();
    }
});

const desktopViewport = window.matchMedia("(min-width: 769px)");
const handleViewportChange = event => {
    if (event.matches) {
        closeNavMenu();
    }
};

if (desktopViewport.addEventListener) {
    desktopViewport.addEventListener("change", handleViewportChange);
} else {
    desktopViewport.addListener(handleViewportChange);
}

document.querySelectorAll(".project-image img, .figma-preview img").forEach(image => {
    const showFallback = () => image.classList.add("image-missing");

    image.addEventListener("error", showFallback, { once: true });

    if (!image.getAttribute("src") || (image.complete && image.naturalWidth === 0)) {
        showFallback();
    }
});

// =====================================
// TYPING ANIMATION
// =====================================

const typingElement = document.getElementById("typing");

const words = [
    "Siswa SMA",
    "Web Developer",
    "UI/UX Designer",
    "Figma Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    const currentWord = words[wordIndex];

    typingElement.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            charIndex = 0;
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typingEffect, deleting ? 50 : 100);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingEffect();
}

// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

// =====================================
// ACTIVE NAVBAR
// =====================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// =====================================
// FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// =====================================
// CONTACT FORM - WHATSAPP
// =====================================

const contactForm = document.getElementById("contactForm");

// GANTI DENGAN NOMOR WHATSAPP KAMU
const whatsappNumber = "6283820544078";

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Mohon lengkapi semua formulir!");
        return;
    }

    const text =
        `Halo Alvin!%0A%0A` +
        `Nama: ${encodeURIComponent(name)}%0A` +
        `Email: ${encodeURIComponent(email)}%0A` +
        `Pesan: ${encodeURIComponent(message)}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${text}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});