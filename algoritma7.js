const prompt = require("prompt-sync")();

let jumlahKaryawan = Number(prompt("Masukkan jumlah karyawan: "));

let totalGaji = 0;

for (let i = 1; i <= jumlahKaryawan; i++) {
    let jamKerja = Number(prompt("Masukkan jam kerja karyawan " + i + ": "));

    let gaji;

    if (jamKerja > 7) {
        let jamLembur = jamKerja - 7;
        gaji = (7 * 10000) + (jamLembur * 15000);
    } else {
        gaji = jamKerja * 10000;
    }

    console.log("Total gaji karyawan " + i + ": Rp" + gaji);

    totalGaji += gaji;
}

console.log("Total gaji karyawan: Rp" + totalGaji);