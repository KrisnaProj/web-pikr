document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("daftar-artikel");
    const modal = document.getElementById("modal-artikel");
    const btnTutup = document.getElementById("tutup-artikel");
    const elKategori = document.getElementById("baca-kategori");
    const elJudul = document.getElementById("baca-judul");
    const elTanggal = document.getElementById("baca-tanggal");
    const elIsi = document.getElementById("baca-isi");

    if (!grid || typeof DATA_ARTIKEL === "undefined") return;

    // Tampilkan semua kartu artikel
    DATA_ARTIKEL.forEach(function (a) {
        const card = document.createElement("article");
        card.className = "artikel-card";
        const fotoHTML = a.gambar
            ? `<img src="${a.gambar}" alt="${a.judul}" class="artikel-thumb" loading="lazy">`
            : "";

        card.innerHTML = `
            ${fotoHTML}
            <div class="artikel-card-body">
                <span class="artikel-kategori">${a.kategori}</span>
                <h3>${a.judul}</h3>
                <p>${a.ringkasan}</p>
                <div class="artikel-card-footer">
                    <span class="artikel-tanggal">${a.tanggal}</span>
                    <button type="button" class="btn-baca">Baca →</button>
                </div>
            </div>
        `;

        card.querySelector(".btn-baca").addEventListener("click", function () {
            elKategori.textContent = a.kategori;
            elJudul.textContent = a.judul;
            elTanggal.textContent = a.tanggal;
            elIsi.innerHTML = a.isi;
            modal.hidden = false;
            document.body.style.overflow = "hidden";
        });

        grid.appendChild(card);
    });

    function tutupModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    if (btnTutup) btnTutup.addEventListener("click", tutupModal);
    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) tutupModal();
        });
    }
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal && !modal.hidden) tutupModal();
    });
});

