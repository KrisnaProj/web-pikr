document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!toggle || !navLinks) return;

    function tutupMenu() {
        toggle.classList.remove("active");
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
        const terbuka = navLinks.classList.toggle("open");
        toggle.classList.toggle("active", terbuka);
        toggle.setAttribute("aria-expanded", String(terbuka));
    });

    // Tutup otomatis saat salah satu menu diklik
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", tutupMenu);
    });

    // Tutup saat klik di luar navbar
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".navbar")) tutupMenu();
    });
});