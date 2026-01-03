const prosesJumlah = document.getElementById("prosesJumlah");
const prosesKurang = document.getElementById("prosesKurang");
const prosesKali = document.getElementById("prosesKali");
const prosesBagi = document.getElementById("prosesBagi");
const resetButton = document.getElementById("resetCalculator");

function penjumlahan() {
    const a1Jumlah = Number(document.getElementById("a1Jumlah").value);
    const a2Jumlah = Number(document.getElementById("a2Jumlah").value);
    const hitung = a1Jumlah + a2Jumlah;
    document.getElementById("outputPenjumlahan").value = hitung;
}

function pengurangan() {
    const a1Kurang = Number(document.getElementById("a1Kurang").value);
    const a2Kurang = Number(document.getElementById("a2Kurang").value);
    const hitung = a1Kurang - a2Kurang;
    document.getElementById("outputPengurangan").value = hitung;
}

function perkalian() {
    const a1Kali = Number(document.getElementById("a1Kali").value);
    const a2Kali = Number(document.getElementById("a2Kali").value);
    const hitung = a1Kali * a2Kali;
    document.getElementById("outputPerkalian").value = hitung;
}

function pembagian() {
    const a1Bagi = Number(document.getElementById("a1Bagi").value);
    const a2Bagi = Number(document.getElementById("a2Bagi").value);
    if (a2Bagi == 0) {
        alert('Pembagian tidak bisa di bagi dengan angka 0 !');
        return;
    } else {
        const hitung = a1Bagi / a2Bagi;
        document.getElementById("outputPembagian").value = hitung;
    }
}

prosesJumlah.addEventListener('click', penjumlahan);
prosesKurang.addEventListener('click', pengurangan);
prosesKali.addEventListener('click', perkalian);
prosesBagi.addEventListener('click', pembagian);
resetButton.addEventListener('click', function () {
    document.getElementById("a1Jumlah").value = '';
    document.getElementById("a2Jumlah").value = '';
    document.getElementById("a1Kurang").value = '';
    document.getElementById("a2Kurang").value = '';
    document.getElementById("a1Kali").value = '';
    document.getElementById("a2Kali").value = '';
    document.getElementById("a1Bagi").value = '';
    document.getElementById("a2Bagi").value = '';
    document.getElementById("outputPenjumlahan").value = '';
    document.getElementById("outputPengurangan").value = '';
    document.getElementById("outputPerkalian").value = '';
    document.getElementById("outputPembagian").value = '';
});