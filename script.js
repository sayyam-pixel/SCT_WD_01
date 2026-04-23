// Navbar scroll effect (clean + optimized)

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    const isScrolled = window.scrollY > 50;

    navbar.classList.toggle("scrolled", isScrolled);
});