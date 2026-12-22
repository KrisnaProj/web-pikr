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


document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".aurora-bg")) return;

    const aurora = document.createElement("div");
    aurora.className = "aurora-bg";
    aurora.setAttribute("aria-hidden", "true");
    aurora.innerHTML = `
        <span class="aurora-blob aurora-blob-1"></span>
        <span class="aurora-blob aurora-blob-2"></span>
        <span class="aurora-blob aurora-blob-3"></span>
    `;
    document.body.prepend(aurora);
});

/* === MAGNETIC BUTTON EFFECT === */
document.addEventListener("DOMContentLoaded", () => {
    // Hanya aktif di perangkat dengan kursor (laptop/PC)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const magneticBtns = document.querySelectorAll(".btn-magnetic");
    magneticBtns.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            // Ubah angka 0.32 kalau mau tarikan lebih kuat/lembut
            btn.style.transform = `translate(${x * 0.32}px, ${y * 0.32}px)`;
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0px, 0px)";
        });
    });
});

/* === FLOATING CHATBOT PIK-R === */
document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".pikr-chat-toggle")) return;

   const faqData = [
        // === KRISIS / BUTUH BANTUAN SEGERA (Taruh paling atas biar diprioritaskan) ===
        {
            keys: ["putus asa", "menyerah", "gak kuat", "bunuh diri", "self harm", "nyakitin diri", "sakiti diri"],
            reply: `Aku dengar kamu lagi merasa sangat berat sekarang, dan kamu nggak harus menghadapinya sendirian. Tolong segera hubungi orang yang kamu percaya—orang tua, guru BK, wali kelas, atau layanan darurat terdekat / konseling profesional. Kamu sangat berharga dan selalu ada bantuan untukmu.`
        },

        // === MENU UTAMA & NAVIGASI ===
        {
            keys: ["curhat", "konseling", "cerita", "masalah", "konselor", "bantuan"],
            reply: `Kamu bisa langsung buka halaman <a href="konseling.html">Konseling</a> untuk lihat jadwal konselor sebaya, atau DM kami di <a href="https://instagram.com/pik.rskaniga" target="_blank" rel="noopener">@pik.rskaniga</a>.`
        },
        {
            keys: ["aman", "rahasia", "privasi", "identitas", "bocor", "malu", "takut cerita"],
            reply: "100% rahasia terjamin! Identitas dan ceritamu dijaga dengan kode etik kerahasiaan. Kamu juga boleh pakai nama samaran/anonim kalau belum nyaman sebut nama asli."
        },
        {
            keys: ["artikel", "baca", "edukasi", "info", "materi"],
            reply: `Kamu bisa jelajahi bacaan seputar kesehatan mental, Triad KRR, dan tips remaja di halaman <a href="artikel.html">Artikel</a>!`
        },
        {
            keys: ["anggota", "tim", "pengurus", "profil", "siapa"],
            reply: `Kenalan dengan pengurus dan konselor sebaya kami di halaman <a href="profil.html">Profil</a>!`
        },

        // === INFO DASAR & IDENTITAS ===
        {
            keys: ["apa itu pikr", "pik-r", "pik r", "singkatan", "tentang", "pengertian"],
            reply: "PIK-R (Pusat Informasi dan Konseling Remaja) Skaniga adalah wadah dari, oleh, dan untuk remaja di SMKN 3 Magelang. Kita fokus pada edukasi Triad KRR, pendewasaan usia perkawinan, dan jadi teman curhat yang aman."
        },
        {
            keys: ["genre", "salam genre", "generasi berencana"],
            reply: "GenRe itu singkatan dari Generasi Berencana! Salam GenRe mengajak kita sebagai remaja untuk merencanakan masa depan—sekolah yang tuntas, karier matang, dan menjauhi pernikahan dini, seks pranikah, serta NAPZA."
        },
        {
            keys: ["triad krr", "triad", "krr", "3 ancaman"],
            reply: "Triad KRR adalah 3 hal yang paling penting untuk dihindari remaja: (1) Pernikahan dini, (2) Seks pranikah, dan (3) Penyalahgunaan NAPZA (narkoba, psikotropika, dan zat adiktif)."
        },

        // === JADWAL, KONTAK & PENDAFTARAN ===
        {
            keys: ["jadwal", "buka", "piket", "jam", "kapan", "hari"],
            reply: `Jadwal layanan konseling PIK-R Skaniga:<br>• <b>Selasa:</b> 13.00 – 14.30 WIB<br>• <b>Rabu:</b> 10.00 – 11.30 WIB & 13.00 – 14.30 WIB<br>Cek detailnya di halaman <a href="konseling.html">Konseling</a> ya!`
        },
        {
            keys: ["kontak", "email", "ig", "instagram", "sosmed", "hubungi", "dm"],
            reply: `Kamu bisa hubungi kami lewat:<br>• Instagram: <a href="https://instagram.com/pik.rskaniga" target="_blank" rel="noopener">@pik.rskaniga</a><br>• Email: <a href="mailto:pikrskaniga003@gmail.com">pikrskaniga003@gmail.com</a>`
        },
        {
            keys: ["gabung", "daftar", "syarat", "ikut", "masuk", "rekrutmen"],
            reply: `Mau gabung jadi bagian dari PIK-R Skaniga? Pantau terus info rekrutmen di Instagram <a href="https://instagram.com/pik.rskaniga" target="_blank" rel="noopener">@pik.rskaniga</a> atau ngobrol langsung sama pengurus pas jam piket!`
        },

        // === TOPIK REMAJA & KESEHATAN MENTAL ===
        {
            keys: ["overthinking", "cemas", "gelisah", "kepikiran", "takut gagal"],
            reply: "Saat overthinking menyerang, coba tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik. Fokus pada hal yang bisa kamu kontrol hari ini aja, nggak perlu mikirin semua sekaligus. Kalau butuh teman cerita, mampir ke PIK-R ya!"
        },
        {
            keys: ["bully", "bullying", "perundungan", "diejek", "dikucilkan", "diancam"],
            reply: "Kamu berhak merasa aman di sekolah. Bullying—baik fisik, verbal, maupun di sosmed—bukan salahmu. Simpan bukti kalau itu cyberbullying, dan ceritakan ke orang yang kamu percaya, guru BK, atau tim konselor PIK-R Skaniga."
        },
        {
            keys: ["toxic", "teman toxic", "pacaran", "hubungan", "putus", "galau"],
            reply: "Hubungan yang sehat itu bikin kamu merasa dihargai, bukan tertekan atau takut. Nggak apa-apa banget buat bikin batasan (boundaries) demi kesehatan mentalmu sendiri."
        },
        {
            keys: ["stres", "capek", "burnout", "tugas", "pkl", "ujian", "lelah"],
            reply: "Wajar banget kalau ngerasa capek sama tugas sekolah. Coba bagi tugas jadi potongan kecil, tidur cukup, dan ambil jeda 15 menit tanpa layar HP. Semangat ya!"
        },
        {
            keys: ["narkoba", "napza", "rokok", "vape", "miras", "alkohol"],
            reply: "Katakan tidak dengan tegas tapi santai saat ada ajakan mencoba rokok, vape, miras, atau NAPZA. Teman yang baik nggak akan memaksa kamu merusak kesehatan dan masa depanmu."
        },
        {
            keys: ["pernikahan dini", "nikah muda", "usia menikah"],
            reply: "Menurut program GenRe (BKKBN), usia ideal menikah itu 21 tahun untuk perempuan dan 25 tahun untuk laki-laki—supaya fisik, mental, pendidikan, dan finansial sudah benar-benar siap."
        },

        // === KESEHATAN REPRODUKSI & PUBERTAS ===
        {
            keys: ["pubertas", "puber", "perubahan tubuh", "remaja", "jerawat"],
            reply: "Pubertas itu fase normal banget saat tubuh dan emosi mengalami perubahan. Jangan panik kalau muncul jerawat, suara berubah, atau mood naik-turun. Jaga kebersihan diri, tidur cukup, dan makan teratur ya!"
        },
        {
            keys: ["menstruasi", "haid", "datang bulan", "pms", "nyeri haid", "kram"],
            reply: "Nyeri haid ringan itu wajar. Coba kompres perut dengan air hangat, minum air putih yang cukup, dan istirahat. Ganti pembalut setiap 4–6 jam biar tetap bersih dan sehat. Kalau nyerinya parah banget sampai mengganggu aktivitas, sebaiknya periksa ke tenaga kesehatan ya."
        },
        {
            keys: ["kespro", "kesehatan reproduksi", "organ intim", "kebersihan diri"],
            reply: `Menjaga kesehatan reproduksi itu bagian dari peduli sama diri sendiri: jaga area intim tetap bersih dan kering, pakai pakaian dalam yang menyerap keringat, dan cari info dari sumber tepercaya seperti di halaman <a href="artikel.html">Artikel</a>.`
        },

        // === PERCAYA DIRI, INSECURE & SOSMED ===
        {
            keys: ["insecure", "minder", "tidak percaya diri", "kurang pd", "bandingin", "membandingkan"],
            reply: "Wajar banget sesekali merasa insecure, apalagi sering lihat sorotan hidup orang di sosmed. Ingat, orang biasanya cuma posting sisi terbaiknya. Fokus aja ke progres kecil dirimu sendiri hari ini!"
        },
        {
            keys: ["body shaming", "jelek", "gendut", "kurus", "fisik", "penampilan"],
            reply: "Komentar soal fisik itu bukan ukuran nilai dirimu. Setiap tubuh punya keunikan masing-masing. Kalau ada yang sering melontarkan body shaming, batasi interaksi dengannya dan ingat kamu tetap berharga apa adanya."
        },
        {
            keys: ["fomo", "sosmed", "media sosial", "kecanduan hp", "scroll", "gadget"],
            reply: "Kalau scrolling sosmed malah bikin capek atau cemas, coba atur waktu layar (screen time) atau mute akun yang bikin nggak nyaman. Istirahat dari HP sebentar bisa bikin pikiran jauh lebih lega."
        },
        {
            keys: ["cyberbullying", "jejak digital", "sebar foto", "ancam online", "doxxing"],
            reply: "Hati-hati menjaga privasi dan jejak digital. Kalau mengalami cyberbullying atau ancaman online: jangan dibalas dengan emosi, langsung screenshot sebagai bukti, blokir pelaku, lalu laporkan ke orang tua, guru BK, atau pihak berwajib."
        },

        // === KELUARGA, TEMAN & PEER PRESSURE ===
        {
            keys: ["orang tua", "ortu", "keluarga", "di rumah", "dimarahi", "gak didengar"],
            reply: "Nggak selalu gampang ngobrol sama orang tua saat beda pendapat. Coba cari waktu pas suasana lagi santai, lalu sampaikan perasaanmu dengan tenang pakai kalimat 'Aku merasa...' supaya lebih mudah didengar."
        },
        {
            keys: ["nolak", "menolak", "peer pressure", "ikut-ikutan", "dipaksa teman", "ajakan"],
            reply: "Kamu selalu punya hak buat bilang 'nggak'. Bisa coba cara santai seperti: 'Makasih, tapi aku skip dulu ya' atau langsung ganti topik. Teman sejati bakal tetap menghargai keputusanmu."
        },
        {
            keys: ["teman curhat", "cara jadi pendengar", "teman sedih", "cara bantu teman"],
            reply: "Kalau temanmu lagi curhat, kamu nggak harus langsung ngasih solusi. Cukup dengarkan tanpa menghakimi, validasi perasaannya ('Wajar kok kamu ngerasa gitu'), dan temani. Kalau masalahnya terasa berat banget, ajak dia ngobrol ke konselor atau guru BK."
        },
        {
            keys: ["kesepian", "sendiri", "gak punya teman", "sepi"],
            reply: "Ngerasa kesepian itu nggak enak, tapi kamu nggak sendirian. Coba mulai sapa hal kecil ke teman sekelas, ikut kegiatan/ekskul yang kamu suka, atau mampir ke PIK-R Skaniga—selalu ada teman yang siap menyambutmu."
        },

        // === MASA DEPAN & PELAJAR SMK ===
        {
            keys: ["bingung masa depan", "kuliah", "kerja", "wirausaha", "cita-cita", "jurusan"],
            reply: "Masih bingung setelah lulus mau kerja, kuliah, atau wirausaha? Santai, nggak harus langsung punya semua jawabannya sekarang. Mulai aja dari kenali minatmu, kuasai skill di jurusanmu, dan ngobrol sama guru atau kakak kelas."
        },
        {
            keys: ["manajemen waktu", "malas", "prokrastinasi", "nunda", "fokus", "belajar"],
            reply: "Susah mulai belajar atau nugas? Coba teknik Pomodoro: fokus 25 menit, istirahat 5 menit. Jauhkan HP sebentar dan kerjakan satu tugas paling kecil dulu biar momentumnya jalan."
        },

        // === FITUR WEBSITE ===
        {
            keys: ["lite", "lemot", "berat", "lag", "hemat baterai"],
            reply: "Kalau web ini terasa agak berat di HP kamu, klik tombol '⚡ Lite' di pojok kiri bawah buat mematikan efek animasi & blur supaya lebih ringan dan mulus!"
        },
        {
            keys: ["dark mode", "mode gelap", "tema", "terang"],
            reply: "Silau pas baca malam hari? Kamu bisa ganti tema terang/gelap lewat tombol toggle tema yang ada di navbar!"
        },

        // === BASA-BASI ===
        {
            keys: ["halo", "hai", "hi", "hello", "pagi", "siang", "sore", "malam", "assalamualaikum", "p"],
            reply: "Halo! Salam GenRe! 👋 Aku Teman PIK-R Skaniga. Ada yang mau ditanyain soal jadwal konseling, info PIK-R, atau topik remaja?"
        },
        {
            keys: ["makasih", "terima kasih", "thanks", "thank you", "oke", "sip"],
            reply: "Sama-sama! Senang bisa bantu. Kalau ada yang mau ditanyain atau diceritain lagi, chat aja kapan pun ya. Salam GenRe! ✨"
        }
    ];

    function getBotReply(userInput) {
    const text = userInput.toLowerCase().trim();

    for (const item of pikrKnowledge) {
        if (item.keywords.some((key) => text.includes(key))) {
            return item.reply;
        }
    }

    return "Maaf, aku belum paham pertanyaan itu 😅 Coba ketik kata kunci seperti: jadwal, kontak, rahasia, gabung, overthinking, atau bullying. Kamu juga bisa langsung DM @pik.rskaniga!";
}

    const quickOptions = [
        "Gimana cara curhat?",
        "Apakah identitas aman?",
        "Rekomendasi artikel",
        "Siapa tim PIK-R?"
    ];

    const toggle = document.createElement("button");
    toggle.className = "pikr-chat-toggle";
    toggle.setAttribute("aria-label", "Buka asisten PIK-R");
    toggle.innerHTML = "💬";

    const win = document.createElement("div");
    win.className = "pikr-chat-window";
    win.innerHTML = `
        <div class="pikr-chat-header">
            <div>
                <span class="pikr-chat-title">Teman PIK-R</span>
                <span class="pikr-chat-status">● Online • Panduan cepat</span>
            </div>
            <button class="pikr-chat-close" aria-label="Tutup chat">×</button>
        </div>
        <div class="pikr-chat-messages" id="pikrChatMessages"></div>
        <div class="pikr-quick-replies" id="pikrQuickReplies"></div>
        <form class="pikr-chat-form" id="pikrChatForm">
            <input type="text" class="pikr-chat-input" id="pikrChatInput" placeholder="Ketik pertanyaanmu..." autocomplete="off">
            <button type="submit" class="pikr-chat-send">Kirim</button>
        </form>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(win);

    const messages = win.querySelector("#pikrChatMessages");
    const quickWrap = win.querySelector("#pikrQuickReplies");
    const form = win.querySelector("#pikrChatForm");
    const input = win.querySelector("#pikrChatInput");
    const closeBtn = win.querySelector(".pikr-chat-close");

    let greeted = false;

    function addMsg(html, type = "bot") {
        const div = document.createElement("div");
        div.className = `pikr-msg ${type}`;
        div.innerHTML = html;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
    }

    function getReply(text) {
        const clean = text.toLowerCase();
        const match = faqData.find((item) => item.keys.some((k) => clean.includes(k)));
        if (match) return match.reply;
        return `Maaf aku belum paham itu. Coba pilih tombol pertanyaan cepat di bawah, atau langsung kunjungi halaman <a href="konseling.html" style="color:#e11d48;font-weight:600;">Konseling</a> ya.`;
    }

    function handleUserSend(text) {
        const trimmed = text.trim();
        if (!trimmed) return;

        addMsg(trimmed.replace(/</g, "&lt;"), "user");

        const typing = addMsg(`<span class="pikr-typing"><span></span><span></span><span></span></span>`, "bot");
        setTimeout(() => {
            typing.remove();
            addMsg(getReply(trimmed), "bot");
        }, 550);
    }

    quickOptions.forEach((label) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pikr-chip";
        btn.textContent = label;
        btn.addEventListener("click", () => handleUserSend(label));
        quickWrap.appendChild(btn);
    });

    function toggleChat() {
        const isOpen = win.classList.toggle("open");
        toggle.innerHTML = isOpen ? "✕" : "💬";
        if (isOpen && !greeted) {
            greeted = true;
            addMsg("Hai! Aku <strong>Teman PIK-R</strong>. Butuh info soal konseling, privasi, atau artikel remaja? Tinggal pilih tombol di bawah atau ketik langsung.", "bot");
        }
        if (isOpen) setTimeout(() => input.focus(), 180);
    }

    toggle.addEventListener("click", toggleChat);
    closeBtn.addEventListener("click", toggleChat);
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleUserSend(input.value);
        input.value = "";
    });
});

/* === POP-UP BESAR LOGO PIK-R === */
document.addEventListener("DOMContentLoaded", () => {
    const logoImg = document.querySelector(".navbar-brand img, .logo img, nav img");
    if (!logoImg || document.querySelector(".logo-modal-overlay")) return;

    const overlay = document.createElement("div");
    overlay.className = "logo-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
        <button type="button" class="logo-modal-close" aria-label="Tutup logo">×</button>
        <div class="logo-modal-content">
            <img src="${logoImg.currentSrc || logoImg.src}" alt="${logoImg.alt || 'Logo PIK-R Skaniga'}">
            <p class="logo-modal-caption">PIK-R Skaniga</p>
        </div>
    `;
    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector(".logo-modal-close");

    function openLogoModal(e) {
        e.preventDefault(); // Mencegah pindah halaman kalau logo ada di dalam tag <a>
        e.stopPropagation();
        overlay.classList.add("open");
    }

    function closeLogoModal() {
        overlay.classList.remove("open");
    }

    logoImg.addEventListener("click", openLogoModal);
    closeBtn.addEventListener("click", closeLogoModal);
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeLogoModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLogoModal();
    });
});