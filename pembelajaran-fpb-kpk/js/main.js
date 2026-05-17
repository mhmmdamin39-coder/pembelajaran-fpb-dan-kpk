// Fungsi Navigasi Menu
function bukaMenu(idMenu) {
    const semuaMenu = document.querySelectorAll('.konten-menu');
    semuaMenu.forEach(menu => menu.classList.add('hidden'));
    
    const menuTujuan = document.getElementById(idMenu);
    if (menuTujuan) {
        menuTujuan.classList.remove('hidden');
        menuTujuan.scrollIntoView({ behavior: 'smooth' });
    }
}

// LOGIKA GAME POHON FAKTOR INTERAKTIF (Angka 12)
function cekFaktor() {
    const prima = parseInt(document.getElementById('pembagiPrima').value);
    const hasil = parseInt(document.getElementById('hasilBagi').value);
    const GameFeedback = document.getElementById('game-feedback');
    const cabangPohon = document.getElementById('cabang-pohon');

    // Validasi: 12 dibagi 2 = 6
    if (prima === 2 && hasil === 6) {
        GameFeedback.innerHTML = "🎉 Benar! 12 dibagi 2 adalah 6. Yuk lanjut bagi angka 6!";
        GameFeedback.className = "text-green-600 font-bold mt-2";
        
        // Munculkan visualisasi cabang pohon faktor
        cabangPohon.classList.remove('hidden');
        cabangPohon.innerHTML = `
            <div class="flex justify-center items-center gap-8 mt-4 animate-bounce">
                <div class="bg-amber-400 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow">2</div>
                <div class="bg-indigo-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow">6</div>
            </div>
            <p class="text-center text-sm text-slate-500 mt-2">Misi Selanjutnya: Sekarang, bagi angka 6 dengan bilangan prima terkecil!</p>
            <div class="flex gap-2 mt-3 max-w-xs mx-auto">
                <input type="number" id="pembagiPrima2" placeholder="Prima" class="border p-2 rounded w-1/2 text-center">
                <input type="number" id="hasilBagi2" placeholder="Sisa" class="border p-2 rounded w-1/2 text-center">
                <button onclick="cekFaktorTahap2()" class="bg-green-500 text-white px-3 rounded font-bold">🎯</button>
            </div>
            <p id="game-feedback-2" class="text-center font-bold mt-2"></p>
        `;
    } else {
        GameFeedback.innerHTML = "❌ Hmm, coba ingat bilangan prima terkecil untuk membagi 12!";
        GameFeedback.className = "text-red-500 font-bold mt-2";
    }
}

// Logika Tahap 2: 6 dibagi 2 = 3 (Selesai karena 3 adalah prima)
function cekFaktorTahap2() {
    const prima2 = parseInt(document.getElementById('pembagiPrima2').value);
    const hasil2 = parseInt(document.getElementById('hasilBagi2').value);
    const feedback2 = document.getElementById('game-feedback-2');

    if (prima2 === 2 && hasil2 === 3) {
        feedback2.innerHTML = "🏆 LUAR BIASA! Pohon faktor selesai! Faktor prima dari 12 adalah 2 x 2 x 3 = 2² x 3. Kamu resmi jadi Detektif Matematika!";
        feedback2.className = "text-green-600 font-bold mt-2";
    } else {
        feedback2.innerHTML = "❌ Masih kurang tepat, ingat: 6 dibagi berapa supaya menghasilkan bilangan prima?";
        feedback2.className = "text-red-500 font-bold mt-2";
    }
}

// Fungsi untuk ganti tab materi KPK dan FPB
function gantiTabMateri(jenis) {
    const materiKpk = document.getElementById('materi-kpk');
    const materiFpb = document.getElementById('materi-fpb');
    const btnKpk = document.getElementById('btn-tab-kpk');
    const btnFpb = document.getElementById('btn-tab-fpb');

    if (jenis === 'kpk') {
        // Tampilkan KPK, sembunyikan FPB
        materiKpk.classList.remove('hidden');
        materiFpb.classList.add('hidden');
        
        // Ubah warna tombol aktif
        btnKpk.className = "px-5 py-2.5 bg-blue-500 text-white font-kids rounded-xl shadow-md transition transform active:scale-95 cursor-pointer";
        btnFpb.className = "px-5 py-2.5 bg-slate-200 text-slate-600 font-kids rounded-xl shadow-md transition transform active:scale-95 cursor-pointer";
    } else {
        // Tampilkan FPB, sembunyikan KPK
        materiKpk.classList.add('hidden');
        materiFpb.classList.remove('hidden');
        
        // Ubah warna tombol aktif
        btnKpk.className = "px-5 py-2.5 bg-slate-200 text-slate-600 font-kids rounded-xl shadow-md transition transform active:scale-95 cursor-pointer";
        btnFpb.className = "px-5 py-2.5 bg-teal-500 text-white font-kids rounded-xl shadow-md transition transform active:scale-95 cursor-pointer";
    }
}
// GAME TAHAP 1: Membagi angka 12
function cekTahap1() {
    const prima1 = parseInt(document.getElementById('prima1').value);
    const sisa1 = parseInt(document.getElementById('sisa1').value);
    const feedback1 = document.getElementById('feedback1');
    const areaPohon = document.getElementById('area-pohon-visual');

    // Kunci jawaban: 12 dibagi 2 adalah 6
    if (prima1 === 2 && sisa1 === 6) {
        feedback1.innerHTML = "🎉 HEBAT! Cabang pohon pertama tumbuh!";
        feedback1.className = "text-green-600 font-bold mt-2";
        
        // Tampilkan visualisasi pohon tahap berikutnya
        areaPohon.classList.remove('hidden');
        // Kunci input tahap 1 agar tidak diubah-ubah lagi
        document.getElementById('prima1').disabled = true;
        document.getElementById('sisa1').disabled = true;
    } else {
        feedback1.innerHTML = "❌ Hmm, coba ingat bilangan prima terkecil (angka 2) lalu hitung sisanya!";
        feedback1.className = "text-red-500 font-bold mt-2";
    }
}

// GAME TAHAP 2: Membagi angka 6
function cekTahap2() {
    const prima2 = parseInt(document.getElementById('prima2').value);
    const sisa2 = parseInt(document.getElementById('sisa2').value);
    const feedback2 = document.getElementById('feedback2');
    const gameSelesaiBox = document.getElementById('game-selesai-box');

    // Kunci jawaban: 6 dibagi 2 adalah 3
    if (prima2 === 2 && sisa2 === 3) {
        feedback2.innerHTML = "🌱 Pohon Selesai Tumbuh Sempurna!";
        feedback2.className = "text-green-600 font-bold mt-2";
        
        // Tampilkan kotak perayaan sukses
        gameSelesaiBox.classList.remove('hidden');
        // Kunci input tahap 2
        document.getElementById('prima2').disabled = true;
        document.getElementById('sisa2').disabled = true;
        
        // Ubah tampilan bulatan angka 6 yang tadinya berkedip
        document.getElementById('node-sisa-1').classList.remove('animate-pulse');
    } else {
        feedback2.innerHTML = "❌ Sisa angka 6 harus dibagi berapa lagi ya agar bersisa angka prima? Petunjuk: coba bagi 2!";
        feedback2.className = "text-red-500 font-bold mt-2";
    }
}