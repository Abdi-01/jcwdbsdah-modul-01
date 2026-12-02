// VARIABLE: penampung data yang kita beri nama
/**
 * Rumus penulisan variable:
 *      keywordVariable namaVariable = data;
 *
 * Jenis keywordVariable ada 3, yaitu var, let dan const
 *
 * Aturan namaVariable:
 *      - harus diawali dengan huruf atau symbol $ atau _
 *      - tidak boleh diawali dengan angka
 *      - bersifat case-sensitive
 *      - tidak boleh sama dengan nama fungsi yang sudah ada pada javascript
 *      - sesuaikan penamaan variable sesuai konteks data yang ingin disimpan
 *
 * Tipe Data:
 *      1. PRIMITIVE: string, number, boolean, null, undefined
 *      2. NON-PRIMITIVE: array, object
 */

// variable declaration
var message;

// variable initialization
var nama = "Abdi";

// Memanggil data dari variable untuk ditampilkan ke terminal
console.log(nama);

// assign variable
message = "Halo Bro";

message = "Selamat Pagi";

console.log(message);

// Perbedaan sifat dari tiap keyword variable
// var: bersifat redeclare dan reassign
var usia = 40;
var usia = 50;
usia = 60;

// let: bersifat non-redeclare dan reassign
let email = "abdi@mail.com";
// let email = "aldi@mail.com";
email = "edo@mail.com";

// const: bersifat non-redeclare dan non-reassign
const PI = 3.14;
// const PI = 22;

// PI = 22;
// console.log(PI);
