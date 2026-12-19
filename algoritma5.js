const prompt = require("prompt-sync")();

let golongan = Number(prompt("Masukkan golongan listrik (1/2): "));
let pemakaian = Number(prompt("Masukkan pemakaian listrik: "));

let tarif;
let totalBayar;

if (golongan == 1) {
    tarif = 1000;
} else if (golongan == 2) {
    tarif = 2000;
} else {
    tarif = 0;
}

if (tarif == 0) {
    console.log("Golongan tidak valid");
} else {
    if (pemakaian < 100) {
        pemakaian = 100;
    }

    totalBayar = pemakaian * tarif;

    if (pemakaian >= 1000) {
        totalBayar = totalBayar + (totalBayar * 10 / 100);
    }

    console.log("Golongan: " + golongan);
    console.log("Pemakaian: " + pemakaian + " kWh");
    console.log("Total bayar: Rp" + totalBayar);
}