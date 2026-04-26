const janji = new Promise((resolve, reject) => {
    let success = false; // Ubah menjadi false untuk melihat penolakan
    
    if (success) {
        resolve("Data berhasil diambil");
    } else {
        reject("Gagal mengambil data");
    }
});

janji.then(result => {
    console.log(result);
}).catch(error => {
    console.error(error);
});