const prompt = require("prompt-sync")();

let jamMasuk = Number(prompt("Masukkan jam masuk: "));
let jamKeluar = Number(prompt("Masukkan jam keluar: "));

if (jamKeluar < jamMasuk) {
    jamKeluar += 12;
}

let lamaParkir = jamKeluar - jamMasuk;
let biayaParkir;

if (lamaParkir <= 2) {
    biayaParkir = 2000;
} else {
    biayaParkir = 2000 + (lamaParkir - 2) * 500;
}

console.log("Lama parkir: " + lamaParkir + " jam");
console.log("Biaya parkir: Rp" + biayaParkir);