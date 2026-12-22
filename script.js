document.addEventListener("DOMContentLoaded", function () {
    // Ganti dengan email asli PIK-R
    const EMAIL_PIKR = "pikrskaniga003@gmail.com";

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
    // 1. DATA 25 KONSELOR
    // ==========================
    // Tinggal edit nama, hari, jam, tempat, status, dan email di sini
    const DATA_KONSELOR = [
        { nama: "Konselor 1",  hari: "Senin",  jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "krisnaharsya955.com" },
        { nama: "Konselor 2",  hari: "Senin",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor2@gmail.com" },
        { nama: "Konselor 3",  hari: "Selasa", jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor3@gmail.com" },
        { nama: "Konselor 4",  hari: "Selasa", jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor4@gmail.com" },
        { nama: "Konselor 5",  hari: "Rabu",   jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "konselor5@gmail.com" },
        { nama: "Konselor 6",  hari: "Rabu",   jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor6@gmail.com" },
        { nama: "Konselor 7",  hari: "Kamis",  jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor7@gmail.com" },
        { nama: "Konselor 8",  hari: "Kamis",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor8@gmail.com" },
        { nama: "Konselor 9",  hari: "Jumat",  jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor9@gmail.com" },
        { nama: "Konselor 10", hari: "Senin",  jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "konselor10@gmail.com" },
        { nama: "Konselor 11", hari: "Senin",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor11@gmail.com" },
        { nama: "Konselor 12", hari: "Selasa", jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor12@gmail.com" },
        { nama: "Konselor 13", hari: "Selasa", jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor13@gmail.com" },
        { nama: "Konselor 14", hari: "Rabu",   jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "konselor14@gmail.com" },
        { nama: "Konselor 15", hari: "Rabu",   jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor15@gmail.com" },
        { nama: "Konselor 16", hari: "Kamis",  jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor16@gmail.com" },
        { nama: "Konselor 17", hari: "Kamis",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor17@gmail.com" },
        { nama: "Konselor 18", hari: "Jumat",  jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor18@gmail.com" },
        { nama: "Konselor 19", hari: "Senin",  jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "konselor19@gmail.com" },
        { nama: "Konselor 20", hari: "Senin",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor20@gmail.com" },
        { nama: "Konselor 21", hari: "Selasa", jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor21@gmail.com" },
        { nama: "Konselor 22", hari: "Selasa", jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor22@gmail.com" },
        { nama: "Konselor 23", hari: "Rabu",   jam: "10.00 - 11.30", tempat: "Ruang", status: "Tersedia", email: "konselor23@gmail.com" },
        { nama: "Konselor 24", hari: "Kamis",  jam: "13.00 - 14.30", tempat: "Ruang", status: "Tersedia", email: "konselor24@gmail.com" },
        { nama: "Konselor 25", hari: "Jumat",  jam: "09.30 - 11.00", tempat: "Ruang", status: "Tersedia", email: "konselor25@gmail.com" }
    ];

    // Otomatis isi EMAIL_KONSELOR, tabel jadwal, dan dropdown di pop-up
    const EMAIL_KONSELOR = {};
    const tbodyJadwal = document.getElementById("daftar-jadwal");
    const selectJadwal = document.getElementById("janji-jadwal");

    if (tbodyJadwal) tbodyJadwal.innerHTML = "";
    if (selectJadwal) selectJadwal.innerHTML = '<option value="">-- Pilih Jadwal --</option>';

    if (typeof DATA_KONSELOR !== "undefined") {
        const daftarTidakTersedia = typeof TIDAK_TERSEDIA !== "undefined" ? TIDAK_TERSEDIA : [];

        DATA_KONSELOR.forEach(function (k) {
            const label = `${k.hari}, ${k.jam} (${k.nama})`;
            const tersedia = !daftarTidakTersedia.includes(k.nama);
            const statusTeks = tersedia ? "Tersedia" : "Tidak Tersedia";
            const badgeClass = tersedia ? "status-badge" : "status-badge status-penuh";

            EMAIL_KONSELOR[label] = k.email || EMAIL_PIKR;

            if (tbodyJadwal) {
                tbodyJadwal.innerHTML += `
                    <tr>
                        <td>${escapeHTML(k.hari)}</td>
                        <td>${escapeHTML(k.jam)}</td>
                        <td>${escapeHTML(k.nama)}</td>
                        <td>${escapeHTML(k.tempat)}</td>
                        <td><span class="${badgeClass}">${statusTeks}</span></td>
                    </tr>
                `;
            }

            if (selectJadwal) {
                const option = document.createElement("option");
                option.value = label;
                option.textContent = tersedia
                    ? `${k.hari}, ${k.jam} — ${k.nama}`
                    : `${k.hari}, ${k.jam} — ${k.nama} (Tidak Tersedia)`;
                option.disabled = !tersedia;
                selectJadwal.appendChild(option);
            }
        });
    }

    // ==========================
    // 2. BUKA & TUTUP MODAL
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
    // 3. PINDAH TAB DI DALAM MODAL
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
    // 4. SUBMIT FORM CURHAT ONLINE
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
    // 5. SUBMIT FORM JANJI TEMU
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