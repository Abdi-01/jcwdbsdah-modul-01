// STRING: data yang berupa karakter huruf, symbol dan angka. Yang ditandai dengan symbol quotes (""/''/``).
let alamat = "Pagedangan, BSD";
console.log(alamat);

// Merge beberapa data string menjadi satu data baru
// 1. Memanfaatkan konsep penjumlahan
const alamatLengkap = nama + " " + email + ", " + alamat;
console.log(alamatLengkap);

// 2. Menggunakan backthick/Template Literal
const alamatLengkapB = `${nama} ${email}, ${alamat} No B-5`;
console.log(alamatLengkapB);

// Fungsi bawaan pendukung untuk tipe data string
let greeting = "Hello, Purwadhika Student. Hello, Guys";

// length: menghitung panjang karakter pada data string
console.log(greeting.length);

// toLowerCase(): merubah semua karakter menjadi huruf kecil
console.log(greeting.toLowerCase());

// toUpperCase(): merubah semua karakter menjadi huruf besar
console.log(greeting.toUpperCase());

// includes("findChar"): memastikan karakter yang diinputkan ada pada data string yang dituju
console.log(greeting.includes("Purwadhika"));

// replace("findChar", "newChar"): mengganti kata/karakter tertentu yang ditemukan pertama kali
console.log(greeting.replace("Hello", "Halo"));

// replaceAll("findChar", "newChar"): mengganti kata/karakter tertentu yang ditemukan sama
console.log(greeting.replaceAll("Hello", "Halo"));

// charAt(index): mengambil karakter tertentu berdasarkan urutannya
console.log(greeting.charAt(5));

// slice(startIndex, endIndex): mengambil sebagian data string berdasarkan rentang yang diinginkan
console.log(greeting.slice(7, 17));
