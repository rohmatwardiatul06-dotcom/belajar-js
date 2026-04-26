function ambildata(callback) {
    setTimeout(() => {
        let data = "Data berhasil diambil";
        callback(data);
    }, 2000);
}

ambildata(function(result) {
    console.log(result);
});