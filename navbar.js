// Terapkan tema tersimpan secepat mungkin agar tidak kedip putih
(function () {
    const tema = localStorage.getItem("tema");
    if (tema === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
})();

document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");
    const toggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    // === Buat tombol Dark Mode otomatis ===
    if (navbar) {
        const themeBtn = document.createElement("button");
        themeBtn.type = "button";
        themeBtn.className = "theme-toggle";
        themeBtn.setAttribute("aria-label", "Ganti tema gelap atau terang");

        function updateIcon() {
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            themeBtn.textContent = isDark ? "☀️" : "🌙";
            themeBtn.title = isDark ? "Mode Terang" : "Mode Gelap";
        }

        themeBtn.addEventListener("click", function () {
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            if (isDark) {
                document.documentElement.removeAttribute("data-theme");
                localStorage.setItem("tema", "light");
            } else {
                document.documentElement.setAttribute("data-theme", "dark");
                localStorage.setItem("tema", "dark");
            }
            updateIcon();
        });

        updateIcon();

        // Bungkus bareng hamburger supaya rapi sejajar di kanan
        if (toggle) {
            const actions = document.createElement("div");
            actions.className = "nav-actions";
            toggle.parentNode.insertBefore(actions, toggle);
            actions.appendChild(themeBtn);
            actions.appendChild(toggle);
        } else {
            navbar.appendChild(themeBtn);
        }
    }

    // === Logika Hamburger Menu ===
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

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", tutupMenu);
    });

    document.addEventListener("click", function (e) {
        if (!e.target.closest(".navbar")) tutupMenu();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const targets = document.querySelectorAll(
        ".anggota-card, .artikel-card, .cta-konseling, .section-title, .section-desc"
    );

    if (!targets.length) return;

    // Tambahkan class awal .reveal ke semua elemen target
    targets.forEach((el) => el.classList.add("reveal"));

    // Fallback kalau browser sangat lama tidak dukung IntersectionObserver
    if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                // Hitung jeda tipis antar kartu yang sejajar/muncul bareng
                const siblings = Array.from(el.parentElement.children).filter((child) =>
                    child.classList.contains("reveal")
                );
                const index = siblings.indexOf(el);
                const delay = index >= 0 ? Math.min(index % 4, 4) * 70 : 0;

                setTimeout(() => {
                    el.classList.add("is-visible");
                }, delay);

                obs.unobserve(el); // Cuma animasi sekali saat pertama muncul
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    targets.forEach((el) => observer.observe(el));
});

document.addEventListener("DOMContentLoaded", () => {
    // Buat tombol secara otomatis
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "back-to-top";
    btn.setAttribute("aria-label", "Kembali ke atas");
    btn.title = "Kembali ke atas";
    btn.innerHTML = "↑";
    document.body.appendChild(btn);

    // Tampilkan saat scroll lebih dari 300px
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            btn.classList.add("show");
        } else {
            btn.classList.remove("show");
        }
    }, { passive: true });

    // Scroll halus ke paling atas saat diklik
    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    /* === 1. PRELOADER & PAGE FADE TRANSITION === */
    const preloader = document.createElement("div");
    preloader.className = "page-preloader";
    preloader.innerHTML = `<div class="preloader-spinner" aria-label="Memuat..."></div>`;
    document.body.appendChild(preloader);

    const hidePreloader = () => preloader.classList.add("hide");
    window.addEventListener("load", hidePreloader);
    setTimeout(hidePreloader, 800); // Pengaman agar tidak pernah nyangkut

    // Fade halus saat klik link internal antar halaman
    document.addEventListener("click", (e) => {
        const link = e.target.closest("a");
        if (!link) return;
        const href = link.getAttribute("href");
        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("http") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            link.target === "_blank"
        ) {
            return;
        }
        e.preventDefault();
        document.body.classList.add("page-leaving");
        setTimeout(() => {
            window.location.href = href;
        }, 180);
    });

    /* === 2. POP-UP DETAIL ANGGOTA (EVENT DELEGATION) === */
    const modal = document.createElement("div");
    modal.className = "anggota-modal-overlay";
    modal.innerHTML = `
        <div class="anggota-modal-box" role="dialog" aria-modal="true">
            <button type="button" class="anggota-modal-close" aria-label="Tutup">&times;</button>
            <div class="anggota-modal-avatar"></div>
            <h3 class="anggota-modal-name"></h3>
            <span class="anggota-modal-role"></span>
            <p class="anggota-modal-extra"></p>
        </div>
    `;
    document.body.appendChild(modal);

    const avatarEl = modal.querySelector(".anggota-modal-avatar");
    const nameEl = modal.querySelector(".anggota-modal-name");
    const roleEl = modal.querySelector(".anggota-modal-role");
    const extraEl = modal.querySelector(".anggota-modal-extra");
    const closeBtn = modal.querySelector(".anggota-modal-close");

    const closeModal = () => modal.classList.remove("show");

    document.addEventListener("click", (e) => {
        const card = e.target.closest(".anggota-card");
        if (!card) return;

        const img = card.querySelector("img");
        const placeholder = card.querySelector(".anggota-placeholder");
        const name = card.querySelector("h3, h4, .anggota-nama")?.textContent.trim() || "Anggota PIK-R";
        const role = card.querySelector(".anggota-jabatan")?.textContent.trim() || "Pengurus";
        const extra =
            card.dataset.bio ||
            card.querySelector("p:not(.anggota-jabatan)")?.textContent.trim() ||
            "Bagian dari keluarga besar PIK-R Skaniga.";

        avatarEl.innerHTML = img
            ? `<img src="${img.src}" alt="${name}">`
            : (placeholder?.textContent.trim() || name.charAt(0).toUpperCase());

        nameEl.textContent = name;
        roleEl.textContent = role;
        extraEl.textContent = extra;

        modal.classList.add("show");
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});