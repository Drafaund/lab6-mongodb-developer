// ==========================================
// STEP 2: Convert Variables (var -> let/const)
// ==========================================
// Menggunakan const untuk variabel yang tidak diubah nilainya,
// dan let untuk variabel yang nilainya akan di-reassign.
const companyName = "Gama Tech";
let currentYear = 2025;
currentYear = 2026; // Nilai diubah, wajib menggunakan let

// ==========================================
// STEP 3: Convert Functions to Arrow Functions
// ==========================================
// Mengubah deklarasi fungsi ES5 biasa menjadi Arrow Function ES6.
const hitungLuasPersegi = (sisi) => sisi * sisi;

const sapaPengguna = (nama) => {
  return "Halo, selamat datang " + nama + "!";
};

// ==========================================
// STEP 4: Use Template Literals
// ==========================================
// Mengganti konkatenasi string manual (+) menggunakan template literals (backticks ``)
const produk = "Laptop Gaming";
const harga = 15000000;

// ES6 Template Literals
const detailProduk = `Produk: ${produk} dijual dengan harga Rp${harga}.`;
console.log(detailProduk);

// ==========================================
// STEP 5: Apply Modern ES6 Features
// ==========================================

// 1. Default Parameters
// Memberikan nilai default jika argumen tidak diisi saat fungsi dipanggil.
const hitungDiskon = (hargaAwal, diskon = 10) => {
  return hargaAwal - hargaAwal * (diskon / 100);
};

// 2. Destructuring Syntax (Object & Array)
// Membongkar properti objek atau elemen array langsung ke dalam variabel.
const mahasiswa = {
  namaLengkap: "Joni",
  jurusan: "Teknik Informatika",
  angkatan: 2026,
};
// Object Destructuring
const { namaLengkap, jurusan } = mahasiswa;

const koordinat = [105.24, -5.39];
// Array Destructuring
const [longitude, latitude] = koordinat;

// 3. Spread Operator (...)
// Digunakan untuk menggabungkan array atau objek dengan mudah.
const hobiLama = ["Membaca", "Gaming"];
const hobiBaru = ["Koding", "Desain"];

// Menggabungkan array
const semuaHobi = [...hobiLama, ...hobiBaru];

const infoDasar = { id: 101, status: "Aktif" };
// Menggabungkan atau menyalin objek
const infoLengkap = { ...infoDasar, peran: "Developer" };

// ==========================================
// PENGUJIAN / VERIFIKASI OUTPUT DI KONSOL
// ==========================================
console.log("--- HASIL EKSEKUSI ES6 ---");
console.log(`Perusahaan: ${companyName}, Tahun: ${currentYear}`);
console.log(`Luas Persegi (sisi 5): ${hitungLuasPersegi(5)}`);
console.log(sapaPengguna(namaLengkap));
console.log(
  `Harga setelah diskon default (10% dari 100.000): ${hitungDiskon(100000)}`,
);
console.log(
  `Harga setelah diskon custom (20% dari 100.000): ${hitungDiskon(100000, 20)}`,
);
console.log(`Destructuring - Nama: ${namaLengkap}, Jurusan: ${jurusan}`);
console.log(`Destructuring - Koordinat: ${longitude}, ${latitude}`);
console.log("Semua Hobi:", semuaHobi);
console.log("Info Lengkap Objek:", infoLengkap);
