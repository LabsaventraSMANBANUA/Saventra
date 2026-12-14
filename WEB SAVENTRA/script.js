
// SISTEM PENYIMPANAN OTOMATIS

function simpanData() {
    if (!laboratoriumAktif) return;

    localStorage.setItem(
        `saventra_jadwal_${laboratoriumAktif}`,
        JSON.stringify(jadwal)
    );

    localStorage.setItem(
        `saventra_inventaris_${laboratoriumAktif}`,
        JSON.stringify(inventaris)
    );

    localStorage.setItem(
        `saventra_peminjaman_${laboratoriumAktif}`,
        JSON.stringify(peminjaman)
    );
}


function ambilData() {
    if (!laboratoriumAktif) return;

    // MENGAMBIL DATA JADWAL
    jadwal = JSON.parse(
        localStorage.getItem(`saventra_jadwal_${laboratoriumAktif}`)
    ) || [];

    // DATA INVENTARIS AWAL
    const inventarisAwal = {
        "Biologi": [
            {nama: "Mikroskop", jumlah: 5, kondisi: "Baik"},
            {nama: "Preparat", jumlah: 5, kondisi: "Baik"},
            {nama: "Tabung Reaksi", jumlah: 5, kondisi: "Baik"},
            {nama: "Cawan Petri", jumlah: 5, kondisi: "Baik"},
            {nama: "Kaca Pembesar", jumlah: 5, kondisi: "Baik"}
        ],
        "Kimia": [
            {nama: "Gelas Ukur", jumlah: 5, kondisi: "Baik"},
            {nama: "Erlenmeyer", jumlah: 5, kondisi: "Baik"},
            {nama: "Buret", jumlah: 5, kondisi: "Baik"},
            {nama: "Pipet Tetes", jumlah: 5, kondisi: "Baik"},
            {nama: "Gelas Beaker", jumlah: 5, kondisi: "Baik"}
        ],
        "Fisika": [
            {nama: "Neraca", jumlah: 5, kondisi: "Baik"},
            {nama: "Magnet", jumlah: 5, kondisi: "Baik"},
            {nama: "Amperemeter", jumlah: 5, kondisi: "Baik"},
            {nama: "Voltmeter", jumlah: 5, kondisi: "Baik"},
            {nama: "Stopwatch", jumlah: 5, kondisi: "Baik"}
        ],
        "Komputer": [
            {nama: "Komputer", jumlah: 5, kondisi: "Baik"},
            {nama: "Keyboard", jumlah: 5, kondisi: "Baik"},
            {nama: "Mouse", jumlah: 5, kondisi: "Baik"},
            {nama: "Monitor", jumlah: 5, kondisi: "Baik"},
            {nama: "Kabel LAN", jumlah: 5, kondisi: "Baik"}
        ]
    };

    // MENGAMBIL DATA INVENTARIS
    inventaris = JSON.parse(
        localStorage.getItem(`saventra_inventaris_${laboratoriumAktif}`)
    ) || inventarisAwal[laboratoriumAktif] || [];

    // MENGAMBIL DATA PEMINJAMAN
    peminjaman = JSON.parse(
        localStorage.getItem(`saventra_peminjaman_${laboratoriumAktif}`)
    ) || [];

    // MEMPERBAIKI JUMLAH PEMINJAMAN LAMA
    peminjaman = peminjaman.map(p => ({
        ...p,
        jumlah: Number(p.jumlah) || 1
    }));

    // MEMASTIKAN JUMLAH STOK BERUPA ANGKA
    inventaris = inventaris.map(item => ({
        ...item,
        jumlah: Number(item.jumlah) || 0
    }));
}

// DATA AKUN
const akun = {
    admin: {
        password: "admin123",
        role: "admin"
    },
    murid: {
        password: "murid123",
        role: "murid"
    }
};

// DATA WEBSITE
let jadwal = [];
let inventaris = [
    {nama: "Mikroskop", jumlah: 5, kondisi: "Baik"},
    {nama: "Tabung Reaksi", jumlah: 30, kondisi: "Baik"},
    {nama: "Beaker Glass", jumlah: 10, kondisi: "Baik"}
];

let peminjaman = [];
let pengguna = null;
let usernameAktif = null;
let laboratoriumAktif = null;
const app = document.getElementById("app");

// HALAMAN HOME
function home() {
    app.innerHTML = `
        <header>
            <div class="logo"> SAVENTRA</div>
            <button onclick="pilihLaboratorium()">Login</button>
        </header>

        <div class="container">
            <section class="hero">
                <h1>SAVENTRA</h1>
                <h2>Smart Laboratory Inventory &  Management System</h2>
                <p>
                    Kelola jadwal, inventaris, dan peminjaman
                    laboratorium dengan lebih mudah dan efisien.
                </p>
                <button onclick="pilihLaboratorium()">Mulai Sekarang</button>
            </section>

            <div class="cards">
                <div class="card">
                    <h3>📅 Smart Lab Scheduling</h3>
                    <p>Melihat dan mengatur jadwal laboratorium.</p>
                </div>

                <div class="card">
                    <h3>📦 Smart Lab Inventory</h3>
                    <p>Mengelola data barang laboratorium.</p>
                </div>

                <div class="card">
                    <h3>🔄 Smart Borrowing & Return</h3>
                    <p>Mencatat peminjaman dan pengembalian.</p>
                </div>
            </div>
        </div>

        <footer>
            © 2026 SAVENTRA
        </footer>
    `;
}

// PEMILIHAN LABORATORIUM
function pilihLaboratorium() {
    app.innerHTML = `
        <div class="container">
            <section class="hero">
                <h1>PILIH LABORATORIUM</h1>
                <p>Pilih laboratorium yang ingin kamu akses.</p>
            </section>

            <div class="cards">
                <div class="card">
                    <h3>🧬 Laboratorium Biologi</h3>
                    <p>Untuk kegiatan praktikum Biologi.</p>
                    <button onclick="pilihLab('Biologi')">
                        Pilih Lab
                    </button>
                </div>

                <div class="card">
                    <h3>🧪 Laboratorium Kimia</h3>
                    <p>Untuk kegiatan praktikum Kimia.</p>
                    <button onclick="pilihLab('Kimia')">
                        Pilih Lab
                    </button>
                </div>

                <div class="card">
                    <h3>⚛️ Laboratorium Fisika</h3>
                    <p>Untuk kegiatan praktikum Fisika.</p>
                    <button onclick="pilihLab('Fisika')">
                        Pilih Lab
                    </button>
                </div>

                <div class="card">
                    <h3>💻 Laboratorium Komputer</h3>
                    <p>Untuk kegiatan pembelajaran komputer.</p>
                    <button onclick="pilihLab('Komputer')">
                        Pilih Lab
                    </button>
                </div>
            </div>

            <button onclick="home()">Kembali</button>
        </div>
    `;
}

// MENYIMPAN LAB YANG DIPILIH

function pilihLab(namaLab) {
    laboratoriumAktif = namaLab;

    document.body.classList.remove(
        "tema-biologi",
        "tema-kimia",
        "tema-fisika",
        "tema-komputer"
    );

    const temaLab = {
        "Biologi": "tema-biologi",
        "Kimia": "tema-kimia",
        "Fisika": "tema-fisika",
        "Komputer": "tema-komputer"
    };

    document.body.classList.add(temaLab[namaLab]);

    ambilData();
    loginPage();
}

// HALAMAN LOGIN
function loginPage() {
    app.innerHTML = `
        <div class="login-box">
            <h2>SAVENTRA</h2>
            <p>Laboratorium: ${laboratoriumAktif}</p>
            <p>Pilih jenis akun</p>

            <select id="role">
                <option value="murid">Murid</option>
                <option value="admin">Admin</option>
            </select>

            <input id="username" placeholder="Username">

            <input id="password" type="password"
                   placeholder="Password">

            <button onclick="login()">Masuk</button>

            <p style="margin-top:15px;text-align:center">
                <a href="#" onclick="home()">Kembali ke Home</a>
            </p>
        </div>
    `;
}

// PROSES LOGIN
function login() {
    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (
        akun[role] &&
        username === role &&
        password === akun[role].password
    ) {
       pengguna = role;
usernameAktif = username;
dashboard();
    } else {
        alert("Username atau password salah!");
    }
}

// DASHBOARD


// =====================================
// SAVENTRA - LAB FACT OF THE DAY
// =====================================

const faktaLaboratorium = {
    "Biologi": [
        {
            judul: "Sel terkecil",
            fakta: "Sel merupakan unit struktural dan fungsional terkecil penyusun makhluk hidup."
        },
        {
            judul: "Jantung manusia",
            fakta: "Jantung manusia memiliki empat ruang: dua serambi dan dua bilik."
        },
        {
            judul: "Fotosintesis",
            fakta: "Tumbuhan menggunakan energi cahaya untuk mengubah air dan karbon dioksida menjadi glukosa dan oksigen."
        },
        {
            judul: "Mikroskop",
            fakta: "Mikroskop membantu manusia mengamati objek yang terlalu kecil untuk dilihat jelas dengan mata telanjang."
        },
        {
            judul: "DNA",
            fakta: "DNA menyimpan informasi genetik yang menjadi petunjuk perkembangan dan fungsi makhluk hidup."
        }
    ],

    "Kimia": [
        {
            judul: "Air",
            fakta: "Molekul air tersusun dari dua atom hidrogen dan satu atom oksigen, dengan rumus H₂O."
        },
        {
            judul: "Tabel periodik",
            fakta: "Unsur-unsur dalam tabel periodik disusun berdasarkan kenaikan nomor atom."
        },
        {
            judul: "pH",
            fakta: "Skala pH digunakan untuk menyatakan tingkat keasaman atau kebasaan suatu larutan."
        },
        {
            judul: "Oksigen",
            fakta: "Oksigen merupakan unsur penting dalam proses respirasi banyak makhluk hidup."
        },
        {
            judul: "Perubahan kimia",
            fakta: "Pada perubahan kimia, zat awal berubah menjadi zat baru dengan sifat yang berbeda."
        }
    ],

    "Fisika": [
        {
            judul: "Kecepatan cahaya",
            fakta: "Kecepatan cahaya di ruang hampa sekitar 300.000 kilometer per detik."
        },
        {
            judul: "Gravitasi",
            fakta: "Gravitasi membuat benda-benda yang memiliki massa saling tarik-menarik."
        },
        {
            judul: "Bunyi",
            fakta: "Bunyi membutuhkan medium untuk merambat sehingga tidak dapat merambat di ruang hampa."
        },
        {
            judul: "Magnet",
            fakta: "Setiap magnet memiliki dua kutub, yaitu kutub utara dan kutub selatan."
        },
        {
            judul: "Listrik",
            fakta: "Arus listrik adalah aliran muatan listrik melalui suatu penghantar."
        }
    ],

    "Komputer": [
        {
            judul: "CPU",
            fakta: "CPU bertugas menjalankan instruksi dan mengolah data dalam komputer."
        },
        {
            judul: "RAM",
            fakta: "RAM menyimpan data sementara yang sedang digunakan oleh komputer."
        },
        {
            judul: "Biner",
            fakta: "Sistem bilangan biner menggunakan dua angka, yaitu 0 dan 1."
        },
        {
            judul: "Internet",
            fakta: "Internet menghubungkan berbagai jaringan komputer di seluruh dunia."
        },
        {
            judul: "Keyboard",
            fakta: "Keyboard merupakan perangkat input yang digunakan untuk memasukkan teks dan perintah."
        }
    ]
};

function labFactHariIni() {
    const daftarFakta = faktaLaboratorium[laboratoriumAktif];

    if (!daftarFakta) return "";

    const tanggal = new Date();
    const kunciTanggal =
        tanggal.getFullYear() * 10000 +
        (tanggal.getMonth() + 1) * 100 +
        tanggal.getDate();

    const indeks = kunciTanggal % daftarFakta.length;
    const fakta = daftarFakta[indeks];

    return `
        <div class="lab-fact-card">
            <div class="lab-fact-icon">💡</div>
            <div class="lab-fact-content">
                <span class="lab-fact-label">FACT OF THE DAY</span>
                <h2>${fakta.judul}</h2>
                <p>${fakta.fakta}</p>
                <span class="lab-fact-footer">
                    Fakta hari ini • Laboratorium ${laboratoriumAktif}
                </span>
            </div>
        </div>
    `;
}


function dashboard() {
    let totalStok = inventaris.reduce(
        (total, barang) => total + barang.jumlah, 0
    );

    let sedangDipinjam = peminjaman.filter(
        p => p.status === "Dipinjam"
    ).length;

    let sudahKembali = peminjaman.filter(
        p => p.status === "Dikembalikan"
    ).length;

    let barangTerlambat = peminjaman.filter(
    p => cekKeterlambatan(p) === "Terlambat"
    ).length;

    let jumlahDipinjam = peminjaman.filter(
    p => cekKeterlambatan(p) === "Dipinjam"
    ).length;

    let jumlahTerlambat = barangTerlambat;

    let jumlahKembali = peminjaman.filter(
    p => p.status === "Dikembalikan"
    ).length;

    let totalData = Math.max(peminjaman.length, 1);

    let persenDipinjam = jumlahDipinjam / totalData * 100;
    let persenTerlambat = jumlahTerlambat / totalData * 100;
    let persenKembali = jumlahKembali / totalData * 100;

    let barangBaik = inventaris.filter(
        b => b.kondisi === "Baik"
    ).length;

    let perluDicek = inventaris.filter(
        b => b.kondisi === "Perlu Dicek"
    ).length;

    let barangRusak = inventaris.filter(
        b => b.kondisi === "Rusak"
    ).length;
let temaLab = {
    "Biologi": "biologi",
    "Kimia": "kimia",
    "Fisika": "fisika",
    "Komputer": "komputer"
}[laboratoriumAktif] || "default";
    app.innerHTML = `
        <div class="dashboard tema-${temaLab}">

            <aside class="sidebar">
                <h2>⚗ SAVENTRA</h2>

                <button onclick="dashboard()">🏠 Beranda</button>
                <button onclick="lihatJadwal()">📅 Scheduling</button>
                <button onclick="lihatInventaris()">📦 Inventory</button>
                <button onclick="lihatPeminjaman()">🔄 Borrowing & Return</button>
                <button onclick="lihatRiwayat()">📜 Riwayat Peminjaman</button>
                <button onclick="lihatNotifikasi()">🔔 Notification Center</button>
                <button onclick="informasi()">ⓘ Informasi</button>
                <button onclick="logout()">Keluar</button>
            </aside>

            <main class="content">
                <p class="lab-label">SAVENTRA / DASHBOARD</p>

<div class="lab-heading">
    <h1>Laboratorium ${laboratoriumAktif}</h1>
    <p>Smart Laboratory Inventory & Management System</p>
</div>

${labFactHariIni()}

                <button onclick="pilihLaboratorium()">
                Ganti Laboratorium
                </button>

                <p>Selamat datang, ${pengguna.toUpperCase()}!</p>

                <div class="cards">
                    <div class="card">
                        <h3>📦 Total Jenis Barang</h3>
                        <h1>${inventaris.length}</h1>
                    </div>

                    <div class="card">
                        <h3>📊 Total Stok</h3>
                        <h1>${totalStok}</h1>
                    </div>

                    <div class="card">
                        <h3>🔄 Total Peminjaman</h3>
                        <h1>${peminjaman.length}</h1>
                    </div>

                    <div class="card">
                        <h3>⏳ Sedang Dipinjam</h3>
                        <h1>${sedangDipinjam}</h1>
                    </div>

                    <div class="card">
                        <h3>⚠️ Total Barang Terlambat</h3>
                        <h1>${barangTerlambat}</h1>
                    </div>

                    <div class="card">
                        <h3>✅ Sudah Dikembalikan</h3>
                        <h1>${sudahKembali}</h1>
                    </div>

                    <div class="card">
                        <h3>🧪 Kondisi Barang</h3>
                        <p>Baik: ${barangBaik}</p>
                        <p>Perlu Dicek: ${perluDicek}</p>
                        <p>Rusak: ${barangRusak}</p>
                    </div>
                </div>

<div class="card" style="margin-top: 25px;">
    <h2>📊 Grafik Peminjaman Laboratorium</h2>

    <p>Sedang Dipinjam: ${jumlahDipinjam}</p>
    <div style="background:#e5e7eb; height:18px; border-radius:10px;">
        <div style="background:#2864b4; width:${persenDipinjam}%; height:18px; border-radius:10px;"></div>
    </div>

    <p>Terlambat: ${jumlahTerlambat}</p>
    <div style="background:#e5e7eb; height:18px; border-radius:10px;">
        <div style="background:#dc4545; width:${persenTerlambat}%; height:18px; border-radius:10px;"></div>
    </div>

    <p>Sudah Dikembalikan: ${jumlahKembali}</p>
    <div style="background:#e5e7eb; height:18px; border-radius:10px;">
        <div style="background:#20a464; width:${persenKembali}%; height:18px; border-radius:10px;"></div>
    </div>
</div>

            </main>

        </div>
    `;
}

// FITUR SCHEDULING

// Mengubah format waktu "08.00 - 10.00" menjadi menit
function ubahWaktuKeMenit(teks) {
    const cocok = teks.trim().match(
        /^(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})$/
    );

    if (!cocok) return null;

    const jamMulai = Number(cocok[1]) * 60 + Number(cocok[2]);
    const jamSelesai = Number(cocok[3]) * 60 + Number(cocok[4]);

    if (
        Number(cocok[1]) > 23 ||
        Number(cocok[2]) > 59 ||
        Number(cocok[3]) > 23 ||
        Number(cocok[4]) > 59 ||
        jamMulai >= jamSelesai
    ) {
        return null;
    }

    return { mulai: jamMulai, selesai: jamSelesai };
}

// MENAMPILKAN JADWAL
function lihatJadwal() {
    let tombol = pengguna === "admin"
        ? `<button onclick="tambahJadwal()">+ Tambah Jadwal</button>`
        : "";

    let isi = jadwal.map((j, i) => `
        <tr>
            <td>${j.tanggal}</td>
            <td>${j.waktu}</td>
            <td>${j.lab}</td>
            <td>${j.kegiatan}</td>
            <td>${j.guru || "-"}</td>
            <td>${j.status}</td>
            ${pengguna === "admin"
    ? `<td>
        <button onclick="editJadwal(${i})">Edit</button>
        <button onclick="hapusJadwal(${i})">Hapus</button>
    </td>`
    : ""}
        </tr>
    `).join("");

    halaman(`
        <h1>Smart Lab Scheduling</h1>
        <p>Jadwal penggunaan laboratorium</p>

        ${tombol}

        <table>
            <tr>
                <th>Tanggal</th>
                <th>Waktu</th>
                <th>Laboratorium</th>
                <th>Kegiatan</th>
                <th>Guru Pembuat</th>
                <th>Status</th>
                ${pengguna === "admin" ? "<th>Aksi</th>" : ""}
            </tr>
            ${isi}
        </table>
    `);
}

// FORM TAMBAH JADWAL
function tambahJadwal() {
    const contohKegiatan = {
        "Biologi": "Praktikum Biologi",
        "Kimia": "Praktikum Kimia",
        "Fisika": "Praktikum Fisika",
        "Komputer": "Praktikum Komputer"
    };

    halaman(`
        <h1>Tambah Jadwal Laboratorium ${laboratoriumAktif}</h1>

        <div class="form-area">
            <label>Tanggal</label>
            <input type="date" id="tanggal">

            <label>Waktu</label>
            <input id="waktu" placeholder="08.00 - 10.00">

            <label>Laboratorium</label>
            <input value="Laboratorium ${laboratoriumAktif}" disabled>

            <label>Kegiatan</label>
            <input id="kegiatan"
                placeholder="${contohKegiatan[laboratoriumAktif] || "Nama kegiatan"}">

            <label>Guru yang membuat jadwal</label>
            <input id="guru" placeholder="Nama guru">

            <button onclick="simpanJadwal()">Simpan</button>
        </div>
    `);
}

function editJadwal(i) {
    const j = jadwal[i];

    halaman(`
        <h1>Edit Jadwal Laboratorium ${laboratoriumAktif}</h1>

        <div class="form-area">
            <label>Tanggal</label>
            <input type="date" id="tanggal" value="${j.tanggal}">

            <label>Waktu</label>
            <input id="waktu" value="${j.waktu}">

            <label>Laboratorium</label>
            <input value="Laboratorium ${laboratoriumAktif}" disabled>

            <label>Kegiatan</label>
            <input id="kegiatan" value="${j.kegiatan}">

            <label>Guru yang membuat jadwal</label>
            <input id="guru" value="${j.guru || ""}">

            <button onclick="simpanEditJadwal(${i})">
                Simpan Perubahan
            </button>

            <button onclick="lihatJadwal()">Batal</button>
        </div>
    `);
}

function simpanEditJadwal(i) {
    const tanggal = document.getElementById("tanggal").value;
    const waktu = document.getElementById("waktu").value.trim();
    const kegiatan = document.getElementById("kegiatan").value.trim();
    const guru = document.getElementById("guru").value.trim();

    if (!tanggal || !waktu || !kegiatan || !guru) {
        alert("Semua kolom harus diisi!");
        return;
    }

    const waktuBaru = ubahWaktuKeMenit(waktu);

    if (!waktuBaru) {
        alert("Format waktu salah. Contoh: 08.00 - 10.00");
        return;
    }

    const jadwalBentrok = jadwal.find((j, index) => {
        if (index === i) return false;

        const waktuLama = ubahWaktuKeMenit(j.waktu);

        if (!waktuLama) return false;

        return (
            j.tanggal === tanggal &&
            j.lab.trim().toLowerCase() === laboratoriumAktif.toLowerCase() &&
            waktuBaru.mulai < waktuLama.selesai &&
            waktuBaru.selesai > waktuLama.mulai
        );
    });

    jadwal[i] = {
        ...jadwal[i],
        tanggal,
        waktu,
        lab: laboratoriumAktif,
        kegiatan,
        guru,
        status: jadwalBentrok
            ? "Bentrok — perlu diperbaiki"
            : "Tersedia"
    };

    simpanData();

    if (jadwalBentrok) {
        alert(
            "Perubahan disimpan, tetapi jadwal masih bertabrakan dengan:\n" +
            jadwalBentrok.kegiatan +
            "\nWaktu: " + jadwalBentrok.waktu +
            "\n\nSilakan edit kembali jadwal ini."
        );
    } else {
        alert("Jadwal berhasil diperbarui dan tidak bentrok!");
    }

    lihatJadwal();
}

// MENYIMPAN JADWAL DAN MENGECEK TABRAKAN
function simpanJadwal() {
    const tanggal = document.getElementById("tanggal").value;
    const waktu = document.getElementById("waktu").value.trim();
    const lab = laboratoriumAktif;
    const kegiatan = document.getElementById("kegiatan").value.trim();
    const guru = document.getElementById("guru").value.trim();

    if (!tanggal || !waktu || !lab || !kegiatan || !guru) {
        alert("Semua kolom harus diisi!");
        return;
    }

    const waktuBaru = ubahWaktuKeMenit(waktu);

    if (!waktuBaru) {
        alert("Format waktu salah. Contoh: 08.00 - 10.00");
        return;
    }

    // Cari jadwal sebelumnya pada tanggal dan lab yang sama
    const jadwalBentrok = jadwal.find(j => {
        const waktuLama = ubahWaktuKeMenit(j.waktu);

        if (!waktuLama) return false;

        const tanggalSama = j.tanggal === tanggal;
        const labSama = j.lab.trim().toLowerCase() === lab.toLowerCase();

        const waktuBertabrakan =
            waktuBaru.mulai < waktuLama.selesai &&
            waktuBaru.selesai > waktuLama.mulai;

        return tanggalSama && labSama && waktuBertabrakan;
    });

    let status = "Tersedia";

    if (jadwalBentrok) {
        status = "Bentrok — jadwal sebelumnya diprioritaskan";

        alert(
            "PERINGATAN: Jadwal bertabrakan dengan jadwal yang sudah terdaftar!\n\n" +
            "Jadwal sebelumnya: " + jadwalBentrok.kegiatan +
            "\nWaktu: " + jadwalBentrok.waktu +
            "\nGuru: " + (jadwalBentrok.guru || "-") +
            "\n\nJadwal sebelumnya tetap menjadi prioritas."
        );
    }

    jadwal.push({
        tanggal,
        waktu,
        lab,
        kegiatan,
        guru,
        status
    });

    simpanData();

    if (!jadwalBentrok) {
        alert("Jadwal berhasil ditambahkan!");
    }

    lihatJadwal();
}
function hapusJadwal(i) {
    jadwal.splice(i, 1);
    simpanData();
    lihatJadwal();
}

// FITUR INVENTORY

// FITUR INVENTORY
function lihatInventaris() {
    let tombol = pengguna === "admin"
        ? `<button onclick="tambahBarang()">+ Tambah Barang</button>`
        : "";

    halaman(`
        <h1>Smart Lab Inventory</h1>
        <p>Daftar inventaris laboratorium</p>

        ${tombol}

        <input
            type="text"
            id="cariBarang"
            placeholder="Cari nama barang..."
            oninput="cariInventaris()"
        >

        <table>
            <tr>
                <th>Nama Barang</th>
                <th>Jumlah</th>
                <th>Kondisi</th>
                ${pengguna === "admin" ? "<th>Aksi</th>" : ""}
            </tr>
            <tbody id="daftarInventaris"></tbody>
        </table>
    `);

    tampilkanInventaris(inventaris);
}

// MENAMPILKAN DATA INVENTARIS
function tampilkanInventaris(data) {
    let daftar = document.getElementById("daftarInventaris");

    // Warna penanda mengikuti laboratorium aktif
    const warnaLab = {
        "Biologi": {
            latar: "#e8f1e8",
            teks: "#365b3d",
            aksen: "#789b7c"
        },
        "Kimia": {
            latar: "#f0eafa",
            teks: "#654b8a",
            aksen: "#a18ac7"
        },
        "Fisika": {
            latar: "#fbf1d9",
            teks: "#80621e",
            aksen: "#c9a64b"
        },
        "Komputer": {
            latar: "#e5eff8",
            teks: "#345b80",
            aksen: "#729cc5"
        }
    };

    const warna = warnaLab[laboratoriumAktif] || warnaLab["Biologi"];

    if (data.length === 0) {
        daftar.innerHTML = `
            <tr>
                <td colspan="${pengguna === "admin" ? 4 : 3}">
                    Barang tidak ditemukan.
                </td>
            </tr>
        `;
        return;
    }

    daftar.innerHTML = data.map(b => {
        let i = inventaris.indexOf(b);
        let stok = Number(b.jumlah);

        let statusStok = "";
        let ikon = "";

        if (stok <= 0) {
            statusStok = "STOK HABIS";
            ikon = "⚠️";
        } else if (stok <= 5) {
            statusStok = "STOK MENIPIS";
            ikon = "!";
        } else {
            statusStok = "STOK AMAN";
            ikon = "✓";
        }

        return `
            <tr style="
                background: ${stok <= 5 ? warna.latar : "transparent"};
            ">
                <td>
                    <strong>${b.nama}</strong>
                </td>

                <td>
                    <strong>${b.jumlah}</strong>
                    <span style="
                        display: inline-block;
                        margin-left: 8px;
                        padding: 4px 8px;
                        border-radius: 6px;
                        background: ${warna.latar};
                        color: ${warna.teks};
                        border: 1px solid ${warna.aksen};
                        font-size: 11px;
                        font-weight: 600;
                        white-space: nowrap;
                    ">
                        ${ikon} ${statusStok}
                    </span>
                </td>

                <td>${b.kondisi}</td>

                ${pengguna === "admin" ? `
                    <td>
                        <button onclick="editBarang(${i})">Edit</button>
                        <button onclick="hapusBarang(${i})">Hapus</button>
                    </td>
                ` : ""}
            </tr>
        `;
    }).join("");
}
// FITUR PENCARIAN
function cariInventaris() {
    let kata = document
        .getElementById("cariBarang")
        .value.toLowerCase();

    let hasil = inventaris.filter(b =>
        b.nama.toLowerCase().includes(kata)
    );

    tampilkanInventaris(hasil);
}

// FORM TAMBAH BARANG
function tambahBarang() {
    halaman(`
        <h1>Tambah Barang</h1>

        <div class="form-area">
            <label>Nama Barang</label>
            <input id="namaBarang" placeholder="Contoh: Mikroskop">

            <label>Jumlah</label>
            <input type="number" id="jumlahBarang" min="1">

            <label>Kondisi</label>
            <select id="kondisiBarang">
                <option>Baik</option>
                <option>Perlu Dicek</option>
                <option>Rusak</option>
            </select>

            <button onclick="simpanBarang()">Simpan</button>
            <button onclick="lihatInventaris()">Kembali</button>
        </div>
    `);
}

// SIMPAN BARANG
function simpanBarang() {

    let nama = document.getElementById("namaBarang").value.trim();
    let jumlah = Number(document.getElementById("jumlahBarang").value);
    let kondisi = document.getElementById("kondisiBarang").value;

    if (!nama || !Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Nama barang dan jumlah harus diisi dengan benar!");
        return;
    }

    inventaris.push({ 
        nama: nama,
        jumlah: jumlah,
        kondisi: kondisi
    });
    simpanData();

    alert("Barang berhasil ditambahkan!");
    lihatInventaris();
}

// EDIT BARANG
function editBarang(i) {
    if (pengguna !== "admin") return;

    let barang = inventaris[i];

    let nama = prompt("Nama barang:", barang.nama);
    if (nama === null) return;

    let jumlah = prompt("Jumlah barang:", barang.jumlah);
    if (jumlah === null) return;

    let kondisi = prompt(
        "Kondisi barang (Baik / Perlu Dicek / Rusak):",
        barang.kondisi
    );

    if (kondisi === null) return;

    nama = nama.trim();
    jumlah = Number(jumlah);

    if (!nama || !Number.isInteger(jumlah) || jumlah < 0) {
        alert("Data barang tidak valid!");
        return;
    }

    if (!["Baik", "Perlu Dicek", "Rusak"].includes(kondisi)) {
        alert("Pilihan kondisi tidak valid!");
        return;
    }

    barang.nama = nama;
    barang.jumlah = jumlah;
    barang.kondisi = kondisi;

    alert("Data barang berhasil diperbarui!");
    simpanData();
    lihatInventaris();
}

// HAPUS BARANG
function hapusBarang(i) {
    if (pengguna !== "admin") return;

    if (confirm("Yakin ingin menghapus barang ini?")) {
        inventaris.splice(i, 1);
        simpanData();
        lihatInventaris();
    }
}

// MENGHITUNG HARI KETERLAMBATAN (HARI SEKOLAH)
function hitungHariTerlambat(tanggalKembali) {
    if (!tanggalKembali) return 0;

    const bagianTanggal = tanggalKembali.split("-").map(Number);

    if (bagianTanggal.length !== 3 || bagianTanggal.some(Number.isNaN)) {
        return 0;
    }

    const jatuhTempo = new Date(
        bagianTanggal[0],
        bagianTanggal[1] - 1,
        bagianTanggal[2]
    );

    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);

    if (Number.isNaN(jatuhTempo.getTime()) || jatuhTempo >= hariIni) {
        return 0;
    }

    let jumlahHari = 0;
    const tanggal = new Date(jatuhTempo);
    tanggal.setDate(tanggal.getDate() + 1);

    while (tanggal <= hariIni) {
        const hari = tanggal.getDay();

        if (hari !== 0 && hari !== 6) {
            jumlahHari++;
        }

        tanggal.setDate(tanggal.getDate() + 1);
    }

    return jumlahHari;
}

// CEK STATUS KETERLAMBATAN
function cekKeterlambatan(p) {
    if (p.status === "Dikembalikan") {
        return "Dikembalikan";
    }

    const terlambat = hitungHariTerlambat(p.pengembalian);

    if (terlambat > 0) {
        return "Terlambat";
    }

    return "Dipinjam";
}

// FITUR BORROWING & RETURN

function lihatPeminjaman() {
   let tombol = (pengguna === "murid" || pengguna === "admin")
    ? `<button onclick="tambahPeminjaman()">+ Pinjam Barang</button>`
    : "";

    let isi = peminjaman.map((p, i) => `
        <tr>
            <td>${p.nama}</td>
            <td>${p.kelas || "-"}</td>
            <td>${p.barang}</td>
            <td>${p.jumlah}</td>
            <td>${p.tanggal}</td>
            <td>${p.pengembalian}</td>
            <td>${cekKeterlambatan(p)}</td>
            ${pengguna === "admin" && cekKeterlambatan(p) !== "Dikembalikan"
                ? `<td><button onclick="kembalikan(${i})">Sudah Kembali</button></td>`
                : ""}
        </tr>
    `).join("");

    halaman(`
        <h1>Smart Borrowing & Return</h1>
        <p>Data peminjaman barang laboratorium</p>
        <div class="form-area">
        <label>Cari Nama atau Barang</label>
        <input
        type="text"
        id="cariPeminjaman"
        placeholder="Ketik nama atau barang..."
        oninput="filterPeminjaman()"
    >

    <label>Filter Status</label>
    <select id="filterStatus" onchange="filterPeminjaman()">
        <option value="Semua">Semua Status</option>
        <option value="Dipinjam">Dipinjam</option>
        <option value="Terlambat">Terlambat</option>
        <option value="Dikembalikan">Dikembalikan</option>
    </select>
</div>

        ${tombol}

        <table>
            <tr>
                <th>Nama</th>
                <th>Kelas</th>
                <th>Barang</th>
                <th>Jumlah</th>
                <th>Tanggal Pinjam</th>
                <th>Tanggal Kembali</th>
                <th>Status</th>
                ${pengguna === "admin" ? "<th>Aksi</th>" : ""}
            </tr>
            ${isi}
        </table>
    `);
}

function filterPeminjaman() {
    let kataKunci = document.getElementById("cariPeminjaman").value.toLowerCase();
    let statusDipilih = document.getElementById("filterStatus").value;

    let baris = document.querySelectorAll("table tr");

    baris.forEach((tr, index) => {
        if (index === 0) return;

        let teks = tr.innerText.toLowerCase();
        let cocokNamaBarang = teks.includes(kataKunci);

        let status = tr.cells[tr.cells.length -
            (pengguna === "admin" ? 2 : 1)].innerText;

        let cocokStatus =
            statusDipilih === "Semua" || status === statusDipilih;

        tr.style.display =
            cocokNamaBarang && cocokStatus ? "" : "none";
    });
}

// RIWAYAT PEMINJAMAN
function lihatRiwayat() {
    let dataRiwayat = pengguna === "admin"
        ? peminjaman
        : peminjaman.filter(p => p.username === usernameAktif);

    let isi = dataRiwayat.map(p => `
        <tr>
            <td>${p.nama}</td>
            <td>${p.kelas || "-"}</td>
            <td>${p.barang}</td>
            <td>${p.jumlah}</td>
            <td>${p.tanggal}</td>
            <td>${p.pengembalian}</td>
            <td>${p.status}</td>
        </tr>
    `).join("");

    halaman(`
        <h1>📜 Riwayat Peminjaman</h1>
        <p>Catatan peminjaman barang laboratorium</p>

        <table>
            <tr>
                <th>Nama</th>
                <th>Kelas</th>
                <th>Barang</th>
                <th>Jumlah</th>
                <th>Tanggal Pinjam</th>
                <th>Tanggal Kembali</th>
                <th>Status</th>
            </tr>
            ${isi}
        </table>

        <button onclick="dashboard()">Kembali ke Dashboard</button>
    `);
}
// FORM PEMINJAMAN

function tambahPeminjaman() {
    let pilihan = inventaris
    .filter(b => b.jumlah > 0 && b.kondisi === "Baik")
    .map(b => `<option value="${b.nama}">${b.nama} (Stok: ${b.jumlah})</option>`)
    .join("");

    halaman(`
        <h1>Form Peminjaman</h1>

        <div class="form-area">
            <label>Nama Peminjam</label>
            <input id="namaPeminjam">

            <label>Kelas</label>
        <select id="kelasPeminjam">
           <option value="">Pilih Kelas</option>
           <option value="10-A">Kelas 10-A</option>
           <option value="10-B">Kelas 10-B</option>
           <option value="10-C">Kelas 10-C</option>
           <option value="10-D">Kelas 10-D</option>
           <option value="11-A">Kelas 11-A</option>
           <option value="11-B">Kelas 11-B</option>
           <option value="11-C">Kelas 11-C</option>
           <option value="11-D">Kelas 11-D</option>
           <option value="12-A">Kelas 12-A</option>
           <option value="12-B">Kelas 12-B</option>
           <option value="12-C">Kelas 12-C</option>
           <option value="12-D">Kelas 12-D</option>
        </select>

            <label>Barang</label>
            <select id="barangPinjam">
            ${pilihan}
            </select>

           <label>Jumlah Barang</label>
           <input
           type="number"
           id="jumlahBarangPinjam"
           min="1"
           placeholder="Masukkan jumlah barang"
           required
           >

            <label>Tanggal Peminjaman</label>
            <input type="date" id="tanggalPinjam">

            <label>Tanggal Pengembalian</label>
            <input type="date" id="tanggalKembali">

            <button onclick="simpanPeminjaman()">Kirim</button>
        </div>
    `);
}



function simpanPeminjaman() {
    let barang = document.getElementById("barangPinjam").value;
    let jumlah = Number(document.getElementById("jumlahBarangPinjam").value);
    let nama = document.getElementById("namaPeminjam").value.trim();
    let kelas = document.getElementById("kelasPeminjam").value;
    let tanggal = document.getElementById("tanggalPinjam").value;
    let kembali = document.getElementById("tanggalKembali").value;

    if (!nama || !kelas || !tanggal || !kembali || !barang || !document.getElementById("jumlahBarangPinjam").value) {
        alert("Lengkapi semua data!");
        return;
    }

    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Jumlah barang harus berupa angka lebih dari 0!");
        return;
    }

    if (kembali < tanggal) {
        alert("Tanggal pengembalian tidak boleh sebelum tanggal pinjam!");
        return;
    }

    let item = inventaris.find(b => b.nama === barang);

    if (!item || Number(item.jumlah) < jumlah) {
        alert("Stok barang tidak mencukupi!");
        return;
    }

    // Mengurangi stok sesuai jumlah yang dipinjam
    item.jumlah = Number(item.jumlah) - jumlah;

    // Menyimpan data peminjaman
    peminjaman.push({
        nama: nama,
        username: usernameAktif,
        kelas: kelas,
        barang: barang,
        jumlah: jumlah,
        tanggal: tanggal,
        pengembalian: kembali,
        status: "Dipinjam"
    });

    simpanData();

    alert("Peminjaman berhasil dicatat!");

    lihatPeminjaman();
}


// PENGEMBALIAN BARANG

function kembalikan(i) {
    let p = peminjaman[i];

    if (!p || p.status === "Dikembalikan") {
        alert("Barang ini sudah dikembalikan!");
        return;
    }

    let item = inventaris.find(b => b.nama === p.barang);

    if (item) {
        item.jumlah = Number(item.jumlah || 0) + Number(p.jumlah || 1);
    }

    p.status = "Dikembalikan";

    simpanData();

    alert("Barang berhasil dikembalikan!");

    lihatPeminjaman();
}

// TEMPLATE HALAMAN
function halaman(konten) {
    document.querySelector(".content").innerHTML = konten;
}

// LOGOUT
function logout() {
    pengguna = null;
    home();
}

// MENAMPILKAN HOME SAAT WEBSITE DIBUKA
ambilData();
home();

// NOTIFICATION CENTER
function lihatNotifikasi() {
    let daftarNotifikasi = [];

    // CEK STOK INVENTARIS
    inventaris.forEach(b => {
        let stok = Number(b.jumlah);

        if (stok <= 5) {
            daftarNotifikasi.push({
                judul: stok <= 0 ? "Stok Habis" : "Stok Menipis",
                pesan: `${b.nama} memiliki stok ${stok}.`,
                kategori: "Inventaris"
            });
        }
    });

    // CEK PEMINJAMAN TERLAMBAT
    peminjaman.forEach(p => {
        let hariTerlambat = hitungHariTerlambat(p.pengembalian);

        if (p.status !== "Dikembalikan" && hariTerlambat > 0) {
            daftarNotifikasi.push({
                judul: "Peminjaman Terlambat",
                pesan: `${p.nama} belum mengembalikan ${p.barang}. Terlambat ${hariTerlambat} hari sekolah.`,
                kategori: "Peminjaman"
            });
        }
    });

    // TAMPILKAN NOTIFIKASI
    let isi = daftarNotifikasi.map((n, i) => `
    <div
        onclick="bukaNotifikasi(${i})"
        style="
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px 18px;
            margin-bottom: 10px;
            background: white;
            border: 1px solid #e5e7eb;
            border-left: 4px solid ${n.tipe === "danger" ? "#dc4545" : "#e5a323"};
            border-radius: 10px;
            cursor: pointer;
            transition: 0.2s;
        "
        onmouseover="this.style.background='#f7f9f7'"
        onmouseout="this.style.background='white'"
    >
        <span style="font-size: 20px;">🔔</span>
        <div style="flex: 1;">
            <h3 style="font-size: 15px; margin: 0 0 5px;">
                ${n.judul}
            </h3>
            <p style="font-size: 13px; margin: 0; color: #777;">
                ${n.kategori} • ${n.pesan}
            </p>
        </div>
        <span style="color: #888;">›</span>
    </div>
`).join("");

    halaman(`
        <h1 style="font-size: 25px; margin-bottom: 5px;">
            🔔 Notification Center
        </h1>

        <p style="color: #888; margin-bottom: 22px;">
            Pemberitahuan Laboratorium ${laboratoriumAktif}
        </p>

        <div style="
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 12px 18px;
            margin-bottom: 22px;
            background: #f1f5f2;
            border-radius: 10px;
        ">
            <strong style="font-size: 24px;">
                ${daftarNotifikasi.length}
            </strong>
            <span style="font-size: 13px;">
                Notifikasi aktif
            </span>
        </div>

        ${daftarNotifikasi.length > 0 ? isi : `
            <p style="padding: 18px; color: #777;">
                ✅ Tidak ada notifikasi saat ini. Semua aman!
            </p>
        `}
    `);
}
// PINDAH KE HALAMAN SESUAI NOTIFIKASI
function bukaNotifikasi(index) {
    let daftarNotifikasi = [];

    inventaris.forEach(b => {
        let stok = Number(b.jumlah);

        if (stok <= 5) {
            daftarNotifikasi.push({
                kategori: "Inventaris"
            });
        }
    });

    peminjaman.forEach(p => {
        let terlambat = hitungHariTerlambat(p.pengembalian);

        if (p.status !== "Dikembalikan" && terlambat > 0) {
            daftarNotifikasi.push({
                kategori: "Peminjaman"
            });
        }
    });

    let notifikasi = daftarNotifikasi[index];

    if (!notifikasi) return;

    if (notifikasi.kategori === "Inventaris") {
        lihatInventaris();
    } else {
        lihatPeminjaman();
    }
}


