# PRD — Website Eversmile Dental
## 1. Overview Proyek
- Nama Klien      : Eversmile Dental
- Jenis Bisnis    : Dokter Gigi / Klinik Gigi (Klinik Estetik & Ramah Anak)
- Tujuan Website  : Company Profile, Branding Klinik, dan Media Booking Online via WhatsApp
- Tech Stack      : React.js (TypeScript), Tailwind schn ui 
- Deadline        : TBD

## 2. Struktur Folder & Halaman
Struktur folder komponen:
src/
└── components/
    ├── Hero.jsx        → Nama bisnis + CTA utama
    ├── About.jsx       → Cerita singkat & Keunggulan Klinik (Lokasi strategis, Kids-friendly)
    ├── Services.jsx    → Layanan utama (Cabut gigi anak, Scaling/Promo, Tambal gigi, Veneer, Dental Spa)
    ├── Gallery.jsx     → Foto interior pastel, playground anak, dan ruang tindakan
    ├── Testimonial.jsx → Ulasan riil dari Google Maps (drg. Stella, drg. Silvie, drg. Audrey, dll)
    ├── CTA.jsx         → Tombol WhatsApp langsung untuk booking jadwal
    └── Footer.jsx      → Alamat Jamika + Sosmed + Embed Google Maps

## 3. Detail Konten Per Section
### Hero/
- Nama bisnis : Eversmile Dental | Dokter Gigi
- Tagline     : [TBD] (Akan disesuaikan kemudian)
- CTA Button  : "Hubungi Kami via WhatsApp" → wa.me/6282361636161
- Visual      : Background bernuansa pastel cerah/aesthetic dengan foto klinik atau senyum anak.

### About/
- Konten: Klinik gigi strategis di tengah kota Bandung yang mengusung konsep estetik, nyaman, dan sangat ramah anak (*kids-friendly*). Dikenal dengan pelayanan yang sabar, telaten, dan tanpa drama untuk balita/toddler, serta dilengkapi fasilitas playground mini agar anak tidak bosan saat menunggu. Sebelumnya pernah berpraktik di Jl. Pagarsih sebelum pindah ke lokasi Jamika saat ini.

### Services/
- Ditampilkan dalam format card per item dengan ilustrasi/icon menarik:
  1. **Perawatan Gigi Anak (Kids Dentistry)**
     - Deskripsi: Cabut dan tambal gigi anak secara sabar, telaten, bebas drama, dan berhadiah mainan setelah tindakan.
  2. **Pembersihan Karang Gigi (Scaling)**
     - Deskripsi: Proses pembersihan karang gigi yang bersih, nyaman, minim ngilu, dan sering menghadirkan promo menarik.
  3. **Penambalan Gigi Estetik**
     - Deskripsi: Penanganan cepat dan rapi untuk gigi berlubang dengan hasil yang natural.
  4. **Veneer & Dental Aesthetic**
     - Deskripsi: Perawatan estetika gigi untuk senyum rapi, bersih, dan menawan.
  5. **Dental Spa**
     - Deskripsi: Perawatan relaksasi dan kebersihan menyeluruh untuk kesehatan gigi dan mulut Anda.

### Gallery/
- Status foto  : Menyusul / Menggunakan gambar dummy interior bertema pastel pastel gemes.
- Layout       : Grid foto (minimal 6 item).
- Placeholder  : Area Playground Anak, Ruang Tunggu Cozy, Ruang Tindakan (dengan fasilitas screen menonton anak), Ramah K-Popers Vibes.

### Testimonial/
*Diambil langsung dari data ulasan riil Google Maps klien (Menampilkan 3 ulasan terbaik):*
1. **Leny (★★★★★)**: "Cabut gigi susu anak disini, alhamdulillah lancar & pengerjaannya relatif cepat. Dokternya juga sabar dan sangat ramah 🫶🏻"
2. **Ina (★★★★★)**: "BAGUS BGT!! Dr silvie the best, anak aku 4,5 tahun gigi belakang nya bolong, dibersihin dan di tambal sama dr silvie mau dan ga nangis sama sekali."
3. **Merlina Saputra (★★★★★)**: "Buat orang yg takut ke dokter gigi, TOP pokonya. Untuk anak dan dewasa recommended bgt deh. Saya dipegang oleh Drg. Audrey, baik bgttttt mw ngertiin pasien."

### CTA/
- Teks   : "Gigi Sehat, Senyum Ceria Tanpa Takut. Jadwalkan Kedatangan Anda Sekarang!"
- Button : WhatsApp → wa.me/6282361636161
- Visual : Background kontras, bersih, dengan highlight warna pastel utama.

### Footer/
- Alamat   : Jl. Jamika No.99e, Babakan Tarogong, Kec. Bojongloa Kaler, Kota Bandung, Jawa Barat 40231 (Patokan sebelah Bank BJB Syariah)
- Sosmed   : 
  - Instagram: @eversmile_dentalaesthetic
  - Google Maps: https://maps.app.goo.gl/ZTCQohdA9WZSLG2z5
- Copyright: © 2026 Eversmile Dental

## 4. Fitur Teknis
- [x] Tombol WhatsApp floating (sticky di pojok kanan bawah halaman)
- [x] Responsive mobile-first (sangat penting karena mayoritas ibu-ibu/pasien akses lewat HP)
- [x] SEO basic (meta title: "Eversmile Dental Bandung", description, OG tags)
- [x] Google Maps embed di Footer
- [ ] Form kontak / booking : Tidak (Fokus langsung dialihkan ke Fast Response WhatsApp Chat)
- [ ] CMS                    : Tidak (Konten di-hardcode dulu untuk kebutuhan awal Vibe Coding)
- [ ] Section tambahan      : Tidak ada

## 5. Aset yang Dibutuhkan dari Klien
- [ ] Logo Eversmile Dental (format PNG transparan)
- [ ] Foto real playground dan interior klinik warna pastel (minimal 6 foto)
- [ ] Foto para dokter gigi (drg. Stella, drg. Silvie, drg. Audrey, drg. Salma, drg. Jane, dll) untuk menambah kredibilitas (opsional)

## 6. Panduan Desain
- Referensi website : Tidak ada / Mengikuti standar layout dental modern
- Warna utama       : Warna-warna Pastel Gemes (seperti Mint Green, Light Pink/Rose, atau Baby Blue) yang membuang kesan "menakutkan" dari klinik gigi konvensional.
- Tone desain       : Playful namun tetap Modern & Bersih (Kids-friendly & Aesthetic).
- Font              : Sans-serif yang rounded/lembut (contoh: Quicksand, Nunito, atau Poppins) untuk memperkuat kesan ramah dan tidak kaku.

## 7. Catatan Tambahan
- **Fitur Kenyamanan Pasien:** Pada pengerjaan frontend, bisa diselipkan informasi bahwa sistem antrean menggunakan sistem *By Appointment* (jadwal teratur melalui chat) sehingga pasien tidak perlu mengantre lama di lokasi.