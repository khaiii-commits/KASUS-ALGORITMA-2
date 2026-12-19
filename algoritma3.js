const prompt = require("prompt-sync")();

let jamMulai = Number(prompt("Masukkan jam mulai: "));
let menitMulai = Number(prompt("Masukkan menit mulai: "));

let jamSelesai = Number(prompt("Masukkan jam selesai: "));
let menitSelesai = Number(prompt("Masukkan menit selesai: "));

let waktuMulai = jamMulai * 60 + menitMulai;
let waktuSelesai = jamSelesai * 60 + menitSelesai;

if (waktuSelesai < waktuMulai) {
    waktuSelesai += 1440;
}

let lamaMenit = waktuSelesai - waktuMulai;

let hasilJam = Math.floor(lamaMenit / 60);
let hasilMenit = lamaMenit % 60;

console.log("Lama: " + lamaMenit + " menit");
console.log("Lama: " + hasilJam + " jam " + hasilMenit + " menit");