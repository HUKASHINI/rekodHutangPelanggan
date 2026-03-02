document.getElementById("hutangForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let hutang = parseFloat(document.getElementById("hutang").value);
    let bayar = parseFloat(document.getElementById("bayar").value);

    // ❌ ERROR 1:
    // Jika nama semua huruf besar, sistem jadikan kosong (tiada validation)
    if (nama === nama.toUpperCase()) {
        nama = "";
    }

    let baki = hutang - bayar;

    let table = document.getElementById("senaraiHutang");
    let row = table.insertRow();

    row.insertCell(0).innerHTML = nama;
    row.insertCell(1).innerHTML = hutang.toFixed(2);
    row.insertCell(2).innerHTML = bayar.toFixed(2);
    row.insertCell(3).innerHTML = baki.toFixed(2);

    // ❌ ERROR 2:
    // Tindakan hanya teks statik
    row.insertCell(4).innerHTML = "Selesai";

    document.getElementById("hutangForm").reset();
});