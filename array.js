let nilaiSiswa = [80, 75, 90, 60, 85, 70];

// menampilkan nilai siswa
console.log("nilai siswa:", nilaiSiswa);

// menghitung rata-rata
let total = nilaiSiswa.reduce((jumlah, nilai) => jumlah + nilai, 0);
let rataRata = total / nilaiSiswa.length;
console.log("rata-rata nilai:", rataRata);

// menampilakn nilai nilai ≥ 75
let nilaiTinggi = nilaiSiswa.filter(nilai => nilai >= 75);
console.log("nilai ≥ 75:", nilaiTinggi);

// menambah nilai baru nilai baru
nilaiSiswa.push(99);
console.log("setelah tambah nilai baru:", nilaiSiswa);

// menghapus nilai tertentu (misal nilai ke-3)
nilaiSiswa.splice(2, 1); // hapus 1 elemen mulai dari indeks ke-2
console.log("setelah hapus nilai tertentu:", nilaiSiswa);

// menampilkan semua hasil di console
console.log("=== Hasil Akhir ===");
console.log("Nilai siswa:", nilaiSiswa);
console.log("Rata-rata:", rataRata);
console.log("Nilai ≥ 75:", nilaiTinggi);

//pertanyaan dan jawaban pemantik
//mengapa kita memerlukan array? biar bisa nyimpen banyak data sekaligus
//bagaimana array menghemat variabel? soalnya cukup pake satu variabel aja
//apa dampak data bertambah pada array?bisa penuh atau harus ditambah ukuranya
//strategi penampilan data tertentu? panggil pake nomer indeksnya
//kesalahan umum penggunaan array? salah ngambil indeks atau isi datanya beda