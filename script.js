document.addEventListener("DOMContentLoaded", function () {
    // 1. LOGIKA PINDAH TAB (Online vs Langsung)
    const tabOnline = document.getElementById("tab-online");
    const tabLangsung = document.getElementById("tab-langsung");
    const panelOnline = document.getElementById("panel-online");
    const panelLangsung = document.getElementById("panel-langsung");

    if (tabOnline && tabLangsung && panelOnline && panelLangsung) {
        tabOnline.addEventListener("click", function () {
            tabOnline.classList.add("active");
            tabLangsung.classList.remove("active");
            panelOnline.hidden = false;
            panelLangsung.hidden = true;
        });

        tabLangsung.addEventListener("click", function () {
            tabLangsung.classList.add("active");
            tabOnline.classList.remove("active");
            panelLangsung.hidden = false;
            panelOnline.hidden = true;
        });
    }

    // 2. BATASI TANGGAL JANJI TEMU (Tidak bisa pilih tanggal yang sudah lewat)
    const inputTanggal = document.getElementById("janji-tanggal");
    if (inputTanggal) {
        const hariIni = new Date().toISOString().split("T")[0];
        inputTanggal.min = hariIni;
    }

    // Fungsi bantu agar teks input aman ditampilkan (menghindari karakter HTML aneh)
    function escapeHTML(teks) {
        const div = document.createElement("div");
        div.textContent = teks;
        return div.innerHTML;
    }

    // 3. FORM KONSELING ONLINE
    const formOnline = document.getElementById("form-online");
    const hasilOnline = document.getElementById("hasil-online");

    if (formOnline && hasilOnline) {
        formOnline.addEventListener("submit", function (e) {
            e.preventDefault(); // Mencegah halaman reload

            const nama = document.getElementById("online-nama").value.trim();
            const topikSelect = document.getElementById("online-topik");
            const topikTeks = topikSelect.options[topikSelect.selectedIndex].text;
            const pesan = document.getElementById("online-pesan").value.trim();

            hasilOnline.innerHTML = `
                <h4>Pesan Curhat Berhasil Terkirim</h4>
                <p><strong>Dari:</strong> ${escapeHTML(nama)}</p>
                <p><strong>Topik:</strong> ${escapeHTML(topikTeks)}</p>
                <p><strong>Isi Pesan:</strong> ${escapeHTML(pesan)}</p>
                <p style="margin-top: 0.8rem;"><em>Terima kasih sudah berani bercerita. Konselor sebaya akan segera menindaklanjuti pesanmu secara rahasia.</em></p>
            `;
            hasilOnline.hidden = false;
            formOnline.reset();
            hasilOnline.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }

    // 4. FORM JANJI TEMU KONSELING LANGSUNG
    const formJanji = document.getElementById("form-janji");
    const hasilJanji = document.getElementById("hasil-janji");

    if (formJanji && hasilJanji) {
        formJanji.addEventListener("submit", function (e) {
            e.preventDefault();

            const nama = document.getElementById("janji-nama").value.trim();
            const kelas = document.getElementById("janji-kelas").value.trim();
            const jadwal = document.getElementById("janji-jadwal").value;
            const tanggalRaw = document.getElementById("janji-tanggal").value;
            const topik = document.getElementById("janji-topik").value.trim() || "Tidak disebutkan";

            // Ubah format tanggal ke gaya Indonesia (contoh: 21 Desember 2026)
            const tanggalFormatted = new Date(tanggalRaw + "T00:00:00").toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            // Kode booking acak sederhana
            const kodeBooking = "PIKR-" + Math.floor(1000 + Math.random() * 9000);

            hasilJanji.innerHTML = `
                <h4>Tiket Janji Temu Konseling</h4>
                <p><strong>Kode Booking:</strong> ${kodeBooking}</p>
                <p><strong>Nama:</strong> ${escapeHTML(nama)} (${escapeHTML(kelas)})</p>
                <p><strong>Jadwal &amp; Konselor:</strong> ${escapeHTML(jadwal)}</p>
                <p><strong>Tanggal:</strong> ${escapeHTML(tanggalFormatted)}</p>
                <p><strong>Topik:</strong> ${escapeHTML(topik)}</p>
                <p style="margin-top: 0.8rem;"><em>Silakan simpan atau screenshot kode booking ini dan tunjukkan saat datang ke ruang PIK-R.</em></p>
            `;
            hasilJanji.hidden = false;
            formJanji.reset();
            hasilJanji.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }
});