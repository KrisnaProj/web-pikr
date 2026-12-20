document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("daftar-anggota");
    if (!grid || typeof DATA_ANGGOTA === "undefined") return;

    DATA_ANGGOTA.forEach(function (a) {
        const card = document.createElement("div");
        card.className = "anggota-card";

        const inisial = a.nama
            .split(" ")
            .map(kata => kata[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const fotoHTML = a.foto
            ? `<img src="${a.foto}" alt="${a.nama}" class="anggota-foto" loading="lazy">`
            : `<div class="anggota-placeholder">${inisial}</div>`;

        card.innerHTML = `
            ${fotoHTML}
            <h3 class="anggota-nama">${a.nama}</h3>
            <span class="anggota-jabatan">${a.jabatan}</span>
        `;

        grid.appendChild(card);
    });
});