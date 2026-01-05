function tambahKeKeranjang(namaGame, hargaGame) {
    let keranjang = JSON.parse(localStorage.getItem('keranjangBelanja')) || [];

    keranjang.push({
        nama: namaGame,
        harga: hargaGame
    });

    localStorage.setItem('keranjangBelanja', JSON.stringify(keranjang));

    alert("Berhasil! " + namaGame + " sudah masuk keranjang.");
}