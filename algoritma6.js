const prompt = require("prompt-sync")();

let bulanSekarang = Number(prompt("Masukkan bulan saat ini: "));
let bulanDepan = Number(prompt("Masukkan jumlah bulan ke depan: "));

let bulanPernikahan = (bulanSekarang - 1 + bulanDepan) % 12 + 1;

console.log("Bulan pernikahan: " + bulanPernikahan);