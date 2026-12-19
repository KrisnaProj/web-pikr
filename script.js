document.addEventListener("DOMContentLoaded", function () {
    // Ganti alamat email di bawah dengan email asli PIK-R & konselor
    const EMAIL_PIKR = "email-pikr@gmail.com";
    const EMAIL_KONSELOR = {
        "Senin, 10.00 - 11.30 (Konselor 1)": "krisnaharsya955@gmail.com",
        "Rabu, 13.00 - 14.30 (Konselor 2)": "konselor2@gmail.com",
        "Jumat, 09.30 - 11.00 (Konselor 3)": "konselor3@gmail.com"
    };

    // Pengaman anti-XSS sebelum menampilkan teks ke halaman
    function escapeHTML(str) {
        return String(str || "").replace(/[&<>"']/g, function (match) {
            const map = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };
            return map[match];
        });
    }

    // Kirim form ke FormSubmit dengan batas waktu 15 detik
    async function kirimKeFormSubmit(emailTujuan, payload) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        try {
            const res = await fetch(`https://formsubmit.co/ajax/${emailTujuan}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(payload),
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (!res.ok) throw new Error("Server menolak permintaan.");
            return await res.json();
        } catch (err) {
            clearTimeout(timeoutId);
            throw err;
        }
    }

    // ==========================
    // 1. BUKA & TUTUP MODAL
    // ==========================
    const modal = document.getElementById("modal-konseling");
    const btnBuka = document.getElementById("buka-modal");
    const btnTutup = document.getElementById("tutup-modal");

    function bukaModal() {
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function tutupModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    if (modal && btnBuka && btnTutup) {
        btnBuka.addEventListener("click", bukaModal);
        btnTutup.addEventListener("click", tutupModal);

        modal.addEventListener("click", function (e) {
            if (e.target === modal) tutupModal();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !modal.hidden) tutupModal();
        });
    }

    // ==========================
    // 2. PINDAH TAB DI DALAM MODAL
    // ==========================
    const tabOnline = document.getElementById("tab-online");
    const tabLangsung = document.getElementById("tab-langsung");
    const panelOnline = document.getElementById("panel-online");
    const panelLangsung = document.getElementById("panel-langsung");

    function aktifkanTab(mode) {
        const isOnline = mode === "online";

        tabOnline.classList.toggle("active", isOnline);
        tabOnline.setAttribute("aria-selected", String(isOnline));
        panelOnline.hidden = !isOnline;

        tabLangsung.classList.toggle("active", !isOnline);
        tabLangsung.setAttribute("aria-selected", String(!isOnline));
        panelLangsung.hidden = isOnline;
    }

    if (tabOnline && tabLangsung && panelOnline && panelLangsung) {
        tabOnline.addEventListener("click", () => aktifkanTab("online"));
        tabLangsung.addEventListener("click", () => aktifkanTab("langsung"));
    }

    // Batasi tanggal janji temu minimal hari ini
    const inputTanggal = document.getElementById("janji-tanggal");
    if (inputTanggal) {
        const today = new Date().toISOString().split("T")[0];
        inputTanggal.min = today;
    }

    // ==========================
    // 3. SUBMIT FORM CURHAT ONLINE
    // ==========================
    const formOnline = document.getElementById("form-online");
    const hasilOnline = document.getElementById("hasil-online");

    if (formOnline && hasilOnline) {
        formOnline.addEventListener("submit", async function (e) {
            e.preventDefault();

            const nama = document.getElementById("online-nama").value.trim();
            const topik = document.getElementById("online-topik").value;
            const pesan = document.getElementById("online-pesan").value.trim();
            const btnSubmit = formOnline.querySelector('button[type="submit"]');
            const teksAsli = btnSubmit.textContent;

            btnSubmit.disabled = true;
            btnSubmit.textContent = "Mengirim...";
            hasilOnline.hidden = true;

            try {
                await kirimKeFormSubmit(EMAIL_PIKR, {
                    _subject: `Curhat Online PIK-R: ${topik}`,
                    _template: "table",
                    _captcha: "false",
                    Nama: nama,
                    Topik: topik,
                    Pesan: pesan
                });

                hasilOnline.innerHTML = `
                    <h4>Curhat Berhasil Terkirim</h4>
                    <p>Terima kasih, <strong>${escapeHTML(nama)}</strong>. Pesanmu tentang <strong>${escapeHTML(topik)}</strong> sudah dikirim ke email PIK-R.</p>
                `;
                hasilOnline.hidden = false;
                formOnline.reset();
            } catch (err) {
                hasilOnline.innerHTML = `
                    <h4>Gagal Mengirim</h4>
                    <p>${err.name === "AbortError" ? "Koneksi terlalu lama (timeout)." : "Terjadi kendala saat mengirim pesan."} Coba lagi beberapa saat.</p>
                `;
                hasilOnline.hidden = false;
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.textContent = teksAsli;
            }
        });
    }

    // ==========================
    // 4. SUBMIT FORM JANJI TEMU
    // ==========================
    const formJanji = document.getElementById("form-janji");
    const hasilJanji = document.getElementById("hasil-janji");

    if (formJanji && hasilJanji) {
        formJanji.addEventListener("submit", async function (e) {
            e.preventDefault();

            const nama = document.getElementById("janji-nama").value.trim();
            const kelas = document.getElementById("janji-kelas").value.trim();
            const jadwal = document.getElementById("janji-jadwal").value;
            const tanggal = document.getElementById("janji-tanggal").value;
            const topik = document.getElementById("janji-topik").value.trim() || "-";
            const btnSubmit = formJanji.querySelector('button[type="submit"]');
            const teksAsli = btnSubmit.textContent;

            const emailTujuan = EMAIL_KONSELOR[jadwal] || EMAIL_PIKR;

            btnSubmit.disabled = true;
            btnSubmit.textContent = "Mengirim...";
            hasilJanji.hidden = true;

            try {
                await kirimKeFormSubmit(emailTujuan, {
                    _subject: `Janji Temu PIK-R: ${nama} (${kelas})`,
                    _template: "table",
                    _captcha: "false",
                    Nama: nama,
                    Kelas: kelas,
                    Jadwal: jadwal,
                    Tanggal: tanggal,
                    Topik: topik
                });

                hasilJanji.innerHTML = `
                    <h4>Janji Temu Berhasil Diajukan</h4>
                    <p><strong>Nama:</strong> ${escapeHTML(nama)} (${escapeHTML(kelas)})</p>
                    <p><strong>Jadwal:</strong> ${escapeHTML(jadwal)}</p>
                    <p><strong>Tanggal:</strong> ${escapeHTML(tanggal)}</p>
                `;
                hasilJanji.hidden = false;
                formJanji.reset();
            } catch (err) {
                hasilJanji.innerHTML = `
                    <h4>Gagal Mengirim</h4>
                    <p>${err.name === "AbortError" ? "Koneksi terlalu lama (timeout)." : "Terjadi kendala saat mengirim janji temu."} Coba lagi beberapa saat.</p>
                `;
                hasilJanji.hidden = false;
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.textContent = teksAsli;
            }
        });
    }
});