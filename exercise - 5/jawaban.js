//Bagian1 - Promise
//PERTANYAAN
//1. Mengapa kita perlu menambahkan await di dalam messages?
//2. Apa yang terjadi jika await dihapus?
//3. Mengapa kita perlu menggunakan export dan import di sini?

//JAWABAN
//1. Karena helloWorld() mengembalikan Promise. Tanpa await, hasilnya adalah Promise object, bukan string.
//2. Yang tampil di console adalah Promise { <pending> }, bukan "Hello World!".
//3. Agar function helloWorld bisa dipakai di file lain.

//Bagian2 - Fetch
//PERTANYAAN
//1. Mengapa kita butuh .json() setelah fetch()?
//2. Jika API gagal merespons, bagaimana cara menambahkan error handling?

//JAWABAN
//1. Karena fetch() hanya memberi Response object. Supaya bisa dibaca isinya, harus diubah ke JSON.
//2. Gunakan .catch() (Promise chaining) atau try catch (async/await).

//Bagian 3 – Async Await
//PERTANYAAN
//1. Apa perbedaan pendekatan Promise chaining dengan async/await?

//JAWABAN
//1. Promise chaining pakai .then(), lebih panjang dan susah dibaca sedangkan Async/await lebih rapi, mudah dipahami, error handling pakai try catch.

