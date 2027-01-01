import type { PrivacyPolicy } from "../../policy";

export const id: PrivacyPolicy = {
  title: "Kebijakan Privasi",
  updated: "31 Desember 2026",
  intro:
    "Kebijakan ini menjelaskan apa yang dilakukan game Pastel Rows, buatan SaturnWave, dengan data Anda. Kebijakan ini berlaku untuk game di Android. Pembelian dan iklan hadir mulai versi 1.3; versi sebelumnya tidak memiliki keduanya.",
  sections: [
    {
      heading: "Ringkasnya",
      paragraphs: [
        "Klasik dan Petualangan dimainkan di ponsel Anda tanpa akun. Saat Anda pertama kali membuka teka-teki Harian atau Liga, mengambil hadiah yang disimpan di server, atau membeli sesuatu, game membuat akun pemain anonim di server Unity Gaming Services agar skor dan pembelian dapat diperiksa. Game tidak pernah meminta nama, alamat email, atau kata sandi Anda. Pembelian dilakukan melalui Google Play. Iklan berasal dari Google, yang untuk itu menerima ID iklan ponsel Anda; Anda yang memilih apakah iklan boleh dipersonalisasi. Kami tidak menjalankan analitik sendiri.",
      ],
    },
    {
      heading: "Siapa yang bertanggung jawab",
      paragraphs: [
        "SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada, bertanggung jawab atas data yang dijelaskan di sini. Anda dapat menghubungi kami di saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Yang tetap berada di ponsel Anda",
      paragraphs: [
        "Game menyimpan di ponsel Anda progres, rekor, dompet (emas, nyawa, dan booster), pengaturan, pilihan Anda tentang iklan, serta percobaan Harian dan Liga yang belum selesai.",
        "Game juga menanyakan kepada Google Play negara asal akun Google Play Anda, karena aturan peti harian dan iklan berbeda di tiap negara. Jawabannya tetap di ponsel Anda.",
        "Pengingat yang dapat Anda aktifkan (nyawa terisi, teka-teki Harian baru) dijadwalkan di ponsel itu sendiri; tidak ada yang dikirim untuk itu.",
      ],
    },
    {
      heading: "Akun pemain Anda",
      paragraphs: [
        "Akun memiliki ID pemain acak dan nama tampilan yang dibuat game dari dua kata dan sebuah angka, misalnya “Rubah Ambar 4821”. Anda tidak dapat mengetik nama, dan tidak ada teks yang Anda tulis yang dikirim.",
        "Akun menyimpan saldo emas, hadiah yang Anda ambil, pembelian Anda, serta percobaan Harian, Turnamen, dan Liga: langkah yang Anda buat dan skor Anda. Kode server kami di Unity memutar ulang setiap percobaan untuk memeriksa skornya, sehingga game yang diubah tidak dapat mengirim skor palsu. Akun disimpan sampai Anda menghapusnya.",
      ],
    },
    {
      heading: "Yang dilihat pemain lain",
      paragraphs: [
        "Nama tampilan dan skor Anda muncul di peringkat Harian dan Turnamen serta di grup Liga Anda. Grup Liga dapat berisi pemain komputer; mereka selalu ditandai sebagai bot. Peringkat dihapus setelah 35 hari dan grup Liga setelah 5 minggu.",
      ],
    },
    {
      heading: "Pembelian",
      paragraphs: [
        "Pembelian ditangani oleh Google Play; data kartu dan pembayaran Anda tidak pernah sampai ke game maupun kepada kami. Pada setiap pembelian, game memberi Google Play penanda akun pemain Anda, yaitu kode yang tidak menunjukkan ID pemain Anda, agar tidak ada orang lain yang dapat memakai pembelian itu.",
        "Untuk memastikan pembelian itu asli, game mengirim produk dan catatan pembelian dari Google Play ke kode server kami di Unity. Server menanyakannya kepada Google Play dan menyimpan hasilnya di akun Anda: produk, tanggal, nomor transaksi, dan apakah dananya dikembalikan. Emas dari pembelian yang dikembalikan akan ditarik. Google Play juga menunjukkan daftar pesanannya kepada kami (misalnya nomor pesanan, produk, harga, dan negara) untuk pembukuan. Pengembalian dana diminta kepada Google Play.",
      ],
    },
    {
      heading: "Iklan",
      paragraphs: [
        "Game menampilkan iklan dari Google AdMob: sesekali di antara dua permainan, dan saat Anda memilih menonton iklan untuk melanjutkan permainan. Tidak ada iklan selama teka-teki Harian, turnamen, dan Liga. Pembelian “Bebas iklan” mematikan iklan antar permainan.",
        "Google yang memilih iklan, bukan kami. Pustaka iklan Google di dalam game mengumpulkan ID iklan ponsel Anda dan ID set aplikasi (app set ID), alamat IP koneksi Anda (yang menunjukkan kira-kira di mana Anda berada), cara Anda memakai game dan iklannya (misalnya pembukaan, ketukan, dan video yang ditonton), serta data teknis tentang jalannya game, termasuk laporan kesalahan dengan model dan versi sistem ponsel Anda. Google memakai data ini untuk menampilkan dan mengukur iklan, membatasi seberapa sering Anda melihat iklan yang sama, untuk analitik, dan untuk mencegah penipuan. Untuk iklan, kami tidak memberikan ID pemain, skor, atau pembelian Anda kepada Google, dan Google hanya menunjukkan jumlah total kepada kami.",
        "Google sendiri bertanggung jawab atas apa yang dilakukannya dengan data ini. Penjelasannya ada di sini: https://policies.google.com/technologies/partner-sites?hl=id",
      ],
    },
    {
      heading: "Iklan yang dipersonalisasi: pilihan Anda",
      paragraphs: [
        "Iklan yang dipersonalisasi dipilih berdasarkan minat yang dilihat Google dari penggunaan aplikasi dan situs web Anda. Game berjalan sama saja, baik iklan ini aktif maupun tidak.",
        "Di Wilayah Ekonomi Eropa, Britania Raya, dan Swiss, formulir Google menanyakan pilihan Anda sebelum iklan pertama dimuat. Di Amerika Serikat, formulir Google memungkinkan Anda menolak jika hukum negara bagian Anda memberi hak itu. Anda dapat mengubah pilihan kapan saja di Pengaturan > Kelola pilihan iklan.",
        "Di Turki, dan selama game belum mengetahui negara Anda, iklan yang dipersonalisasi nonaktif. Iklan ini hanya dipakai jika Anda sendiri mengaktifkan Pengaturan > Iklan yang dipersonalisasi, dan Anda dapat menonaktifkannya lagi kapan saja.",
        "Di semua negara lain, iklan yang dipersonalisasi aktif sejak awal, dan Anda dapat menonaktifkannya kapan saja di Pengaturan > Iklan yang dipersonalisasi.",
        "Iklan yang tidak dipersonalisasi tetap dapat memakai ID iklan untuk membatasi seberapa sering Anda melihat suatu iklan, mengukur iklan, dan mencegah penipuan. Anda dapat menyetel ulang atau menghapus ID iklan di setelan ponsel, di Google > Iklan atau Privasi > Iklan, tergantung ponselnya.",
      ],
    },
    {
      heading: "Yang diterima Unity",
      paragraphs: [
        "Unity Technologies menjalankan akun pemain, penyimpanannya, kode server kami, dan peringkat untuk kami (Unity Gaming Services). Saat game terhubung, pustaka Unity juga mengirim kepada Unity data teknis yang dibutuhkan layanan ini, seperti ID yang diberikan Unity untuk instalasi ini, model dan versi sistem ponsel Anda, versi game, dan alamat IP koneksi Anda. Unity tidak menerima ID iklan Anda. Unity menyimpan log kode server kami selama 7 hari; log itu tidak pernah memuat ID pemain Anda. Kebijakan privasi Unity sendiri berlaku untuk apa yang dilakukan Unity dengan data ini: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Cadangan, pemasangan ulang, dan ponsel baru",
      paragraphs: [
        "Game mematikan pencadangan otomatis Android. Jika Anda pindah ke ponsel baru dengan transfer antarponsel Android, file game dan info masuknya mungkin ikut, dan akun Anda bersamanya.",
        "Jika Anda mencopot game atau berganti ponsel tanpa transfer seperti itu, game dimulai dari awal dengan akun baru. Akun lama tetap di server sampai Anda meminta kami menghapusnya.",
      ],
    },
    {
      heading: "Menghapus data Anda",
      paragraphs: [
        "Di dalam game: Pengaturan > Akun > Hapus akun menghapus dari server akun Anda beserta emas, hadiah, pembelian, percobaan, dan skornya; Anda memilih apakah simpanan di ponsel juga dihapus. Mencopot game menghapus semua datanya dari ponsel.",
        "Jika Anda sudah tidak memiliki game ini, tulis ke saturnwave.apps@gmail.com dengan kode pemain Anda (terlihat di Pengaturan > Akun) dan kami akan menghapus akun Anda dalam beberapa hari.",
        "Setelah penghapusan, skor yang sudah dihitung di grup Liga tetap ada di sana tanpa nama atau ID Anda sampai grup itu dihapus (paling lama 5 minggu), pemeriksaan anticurang menyimpan penanda anonim selama 3 hari, dan log server hilang dalam 7 hari. Kami menyimpan permintaan lewat email, beserta kode pemainnya, selama 30 hari sebagai catatan jawaban kami. Untuk mencegah penipuan, catatan setiap pembelian (toko, produk, tanggal, nomor transaksi, dan apakah dananya dikembalikan) disimpan selama 36 bulan, tanpa ID pemain atau nama Anda. Tidak ada lagi yang tersisa pada kami.",
        "Yang dikumpulkan Google untuk iklan ada di Google; data itu tidak dapat dihapus dari dalam game. Menghapus ID iklan di setelan ponsel mengakhiri pemakaiannya untuk Anda.",
      ],
    },
    {
      heading: "Layanan yang kami pakai",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: akun pemain, penyimpanannya, kode server kami, dan peringkat) dan Google (Google Play, yang memasang dan memperbarui game serta menangani pembelian; Google AdMob dan formulir persetujuan Google untuk iklan). Unity dan Google dapat memproses data di luar negara Anda, termasuk di Amerika Serikat. Kami tidak menjual data Anda demi uang dan tidak membagikannya kepada siapa pun selain itu. Sebagian hukum menganggap iklan yang dipersonalisasi sebagai penjualan atau pembagian data; Anda dapat menolaknya di Pengaturan > Kelola pilihan iklan.",
      ],
    },
    {
      heading: "Dasar hukum dan hak Anda",
      paragraphs: [
        "Di tempat GDPR atau hukum serupa berlaku: akun pemain dan datanya diperlukan untuk menyediakan teka-teki Harian, Turnamen, dan Liga yang Anda buka; pemeriksaan pembelian diperlukan untuk menyerahkan apa yang Anda beli; pemeriksaan anticurang dan catatan pembelian yang disimpan setelah penghapusan menjaga permainan yang adil dan mencegah penipuan; iklan membiayai game gratis. Jika hukum mewajibkan persetujuan untuk iklan yang dipersonalisasi atau untuk pemakaian ID iklan, hal itu hanya terjadi dengan persetujuan Anda, yang dapat Anda tarik kapan saja.",
        "Anda dapat menanyakan apakah dan bagaimana kami memakai data Anda serta siapa yang menerimanya, meminta salinan, meminta data itu diperbaiki atau dihapus, atau menolak pemakaiannya, dengan menulis ke saturnwave.apps@gmail.com. Anda juga dapat mengadu ke otoritas pelindungan data di negara Anda.",
      ],
    },
    {
      heading: "Anak-anak",
      paragraphs: [
        "Game ini tidak ditujukan untuk anak di bawah 13 tahun dan kami tidak dengan sengaja mengumpulkan data pribadi mereka. Jika Anda yakin seorang anak di bawah 13 tahun telah memberikan data kepada kami, tulislah kepada kami dan kami akan menghapusnya. Game hanya meminta kepada Google iklan untuk khalayak umum atau berperingkat PG (bimbingan orang tua).",
      ],
    },
    {
      heading: "Perubahan",
      paragraphs: [
        "Jika layanan lain ditambahkan ke game, kebijakan ini akan diperbarui sebelum layanan itu hadir, dan game akan meminta persetujuan yang diperlukan. Tanggal di bagian atas menunjukkan perubahan terakhir.",
      ],
    },
  ],
};
