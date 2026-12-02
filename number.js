// NUMBER: tipe data berbasis angka yang bisa dihitung
let jarak = 500; // data angka INTEGER
let berat = 90.45; // data angka FLOAT/DECIMAL
console.log(typeof berat);

// MATH Object: fungsi math yang disediakan oleh JS untuk membantu proses perhitungan
const PI = Math.PI;
console.log(PI);

// Pembulatan
let angka = 25.4;
console.log(Math.round(angka));
console.log(Math.ceil(angka));
console.log(Math.floor(angka));

console.log(Math.sqrt(4));
console.log(Math.cbrt(8));

console.log(Math.random());

// MIN and MAX
console.log(Math.min(12, 1, -4, 20, -40));
console.log(Math.max(12, 1, -4, 20, -40));

// Arithmathics
let angkaA = 40;
let angkaB = 50;

const Penjumlahan = angkaA + angkaB;
console.log(Penjumlahan);

// INCREMENT dan DECREMENT
let count = 0;
// INC
count++;
count++;
console.log(count);

// INC > kelipatan 1
count += 5;
count += 5;
console.log(count);

// DEC
count--;
count--;
console.log(count);

// Parsing data
let angkaD = "123.456";
console.log(parseInt(angkaD));
console.log(parseFloat(angkaD));
console.log(parseInt("abc"));

let price = 52500;
console.log(price.toString());
console.log(price.toLocaleString("id-ID"));
console.log(
  price.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }),
);

// DATE: class data yang berhubungan dengan satuan waktu
const now = new Date();
console.log(now);
console.log(now.toLocaleString("id-ID"));

console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getDate());
console.log(now.getDay());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());
console.log(now.getMilliseconds());
console.log(now.getTime());

// Spesifik date
const dateA = new Date("2025-01-30");
console.log(dateA.toLocaleString("id-ID"));

// Set methodes: merubah informasi waktu
dateA.setMonth(10);
console.log(dateA.toLocaleString("id-ID"));
console.log(dateA);
