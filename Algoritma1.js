const prompt = require("prompt-sync")();

let jamMasuk = Number(prompt("Masukkan jam masuk: "));
let jamKeluar = Number(prompt("Masukkan jam keluar: "));

if (jamKeluar < jamMasuk) {
    jamKeluar += 12;
}

let lamaBekerja = jamKeluar - jamMasuk;

console.log("Lama bekerja " + lamaBekerja + " jam");