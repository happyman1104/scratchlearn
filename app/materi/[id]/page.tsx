// app/materi/[id]/page.tsx
import Link from "next/link";

// 1. KITA TAMBAHKAN SLOT 'gambar2' DI SINI
type MateriType = {
  judul: string;
  deskripsi: string;
  isi: string;
  gambar?: string;
  gambar2?: string;
};

const dataMateri: Record<string, MateriType> = {
  "1": {
    judul: "Pengantar Scratch & Pemikiran Komputasional",
    deskripsi:
      "Belajar cara berpikir seperti programmer tanpa harus pusing mengetik kode.",
    gambar: "/images/antarmuka-scratch.png",
    isi: `Pernahkah kamu membayangkan bagaimana sebuah game seperti Mobile Legends atau Minecraft dibuat? Semuanya berawal dari logika! 🚀

Scratch adalah bahasa pemrograman visual dari MIT (universitas top di Amerika). Di sini, kamu tidak perlu mengetik kode bahasa Inggris yang rumit sampai keriting. Kamu hanya perlu menyusun blok-blok berwarna seperti bermain puzzle (Visual Block Programming). 

Tujuan utama kita di sini adalah melatih "Pemikiran Komputasional". Ini adalah kemampuan memecahkan masalah dengan cara membaginya menjadi langkah-langkah kecil yang logis (Algoritma).

Mengenal Layar Kerjamu:
• Block Palette (Lemari Blok): Ada di sebelah kiri. Ini adalah tempat semua blok perintah disimpan, mulai dari blok untuk berjalan, bersuara, sampai berhitung.
• Script Area (Meja Kerja): Ada di tengah. Di sinilah kamu menyusun blok-blok tadi menjadi sebuah algoritma yang masuk akal.
• Stage (Panggung): Layar TV di sebelah kanan. Tempat kamu melihat langsung hasil karyamu bergerak secara real-time!`,
  },
  "2": {
    judul: "Sprite, Backdrop & Koordinat Kartesius",
    deskripsi:
      "Mengenal aktor panggung dan cara menentukan posisi mereka dengan matematika.",
    gambar: "/images/sprite-backdrop.png",
    gambar2: "/images/sprite-backdrop1.png",
    isi: `Setiap game atau cerita pasti punya tokoh utama dan tempat kejadian. Di dunia Scratch, kita menyebutnya dengan Sprite dan Backdrop! 🎨

1. Sprite (Karakter/Aktor)
Karakter bawaan Scratch adalah Si Kucing Oren. Tapi tenang, kamu bisa menggantinya dengan naga, mobil balap, manusia, atau bahkan menggambar jagoanmu sendiri.

2. Panggung dan Titik Koordinat (X & Y)
Nah, ini bagian pentingnya! Panggung Scratch bukanlah ruang kosong tanpa batas. Panggung ini sebenarnya adalah sebuah peta Matematika yang disebut Koordinat Kartesius.

Untuk menyuruh karaktermu pindah tempat, kamu harus paham garis ini:
• Sumbu X (Garis Mendatar): Mengatur posisi Kiri dan Kanan. Titik tengahnya adalah X: 0. Jika X ditambah, karakter maju ke kanan. Jika X dikurangi (minus), karakter mundur ke kiri.
• Sumbu Y (Garis Berdiri): Mengatur posisi Atas dan Bawah. Titik tengahnya adalah Y: 0. Mau buat karakter melompat? Tambahkan nilai Y-nya!

Titik pusat panggung persis berada di Koordinat X: 0 dan Y: 0.`,
  },
  "3": {
    judul: "Motion Block: Navigasi & Arah Hadap",
    deskripsi:
      "Membuat karakter berjalan, berteleportasi, dan berputar menggunakan blok Biru.",
    gambar: "/images/blok-motion.png",
    isi: `Waktunya membuat karaktermu hidup dan bergerak! Kategori Motion (Warna Biru) adalah kunci untuk mengatur posisi (X dan Y) karakter di atas panggung. 🏃‍♂️

Ada dua cara untuk memindahkan karakter di dalam pemrograman:

1. Jalan Biasa (Relative Movement)
Karakter bergerak dari posisinya saat ini.
• move (10) steps: Karakter maju 10 langkah ke arah ia menghadap.
• turn (15) degrees: Karakter berputar sedikit seperti jarum jam.

2. Teleportasi Instan (Absolute Movement)
Karakter langsung berpindah ke titik tertentu tanpa peduli posisi awalnya.
• go to x: (0) y: (0): Karakter langsung muncul di tengah panggung. Sangat berguna untuk mengembalikan posisi pemain saat game over!

Bermain dengan Derajat Arah:
Karakter juga bisa diatur arah hadapnya menggunakan blok "point in direction":
• 90 = Menghadap Kanan (Awal)
• -90 = Menghadap Kiri
• 0 = Menghadap Atas
• 180 = Menghadap Bawah`,
  },
  "4": {
    judul: "Event Block: Tombol Pemicu Animasi",
    deskripsi: "Memberi aba-aba kapan sebuah kode harus mulai berjalan.",
    gambar: "/images/blok-event-lengkap.png",
    isi: `Bayangkan kamu sudah menyusun mobil balapan yang keren, tapi kamu tidak punya kunci untuk menyalakan mesinnya. Nah, Event Block (Blok Kuning) adalah "Kunci Mesin" tersebut! ⚡

Dalam dunia coding, ini disebut Pemrograman Berbasis Kejadian (Event-Driven). Artinya, program cuma akan diam saja sampai pemain melakukan sesuatu (misalnya memencet tombol).

Pemicu (Trigger) Paling Penting:
• When 🏁 clicked: Ini tombol "Mulai" utama. Semua kode di bawah blok ini akan otomatis berjalan saat bendera hijau di layar ditekan.
• When [space] key pressed: Membuat karaktermu melompat saat pemain menekan spasi di keyboard laptop. Ini dasar pembuatan game!

Mengirim Pesan Rahasia (Broadcast) 📡
Terkadang, karakter A harus menyuruh karakter B melakukan sesuatu. Misalnya: Karakter Peluru mengenai Musuh. Peluru harus "berteriak" menyuruh musuh menghilang.
Di Scratch, teriakan ini menggunakan blok "Broadcast (message)". Ini adalah cara canggih agar objek-objek di dalam game-mu bisa saling berkomunikasi.`,
  },
  "5": {
    judul: "Control Block: Logika & Aturan Main",
    deskripsi:
      "Membuat game yang cerdas dengan aturan Jika-Maka dan Perulangan.",
    gambar: "/images/blok-control-lengkap.png",
    isi: `Kategori Control (Warna Oranye) adalah "Otak" dari setiap game buatanmu. Di sinilah programmu belajar mengambil keputusan sendiri tanpa disuruh terus-menerus. 🧠

1. Logika Perulangan (Looping)
Programmer itu cerdas dan tidak suka bekerja dua kali.
• forever: Rahang buaya yang tidak pernah tertutup. Semua blok di dalamnya akan diulang selamanya. Cocok untuk membuat awan yang terus berjalan di latar belakang.
• repeat (10): Mengulang sebuah gerakan dalam jumlah tertentu.

2. Membuat Aturan Main (Percabangan Bersyarat)
Sebuah game pasti punya aturan. "JIKA pemain kena duri, MAKA nyawa berkurang." Di sinilah kita menggunakan blok logika IF-THEN.
• if <...> then: Blok ini punya lubang berbentuk segi enam. Jika syarat di dalam lubang itu terpenuhi (Benar), maka kode di dalamnya akan dieksekusi.
• if <...> then ... else ...: Ini versi lebih canggih. "JIKA jawaban kuis benar, MAKA bunyikan suara tepuk tangan. JIKA SALAH (else), bunyikan suara tetot!"`,
  },
  "6": {
    judul: "Multimedia: Tampilan & Efek Suara",
    deskripsi:
      "Menambahkan efek visual, pergantian kostum, dan audio agar game lebih hidup.",
    gambar: "/images/blok-looks-sound.png",
    isi: `Game yang hebat tidak cuma butuh logika yang pintar, tapi juga grafis dan suara yang keren agar pemain betah berlama-lama! 🎭

Kategori Looks (Warna Ungu) untuk Visual:
• Ganti Kostum (State Management): Tahukah kamu bahwa satu Sprite bisa punya banyak gambar? Dengan memakai blok "next costume" berulang-ulang, karaktermu akan terlihat seperti animasi berjalan sungguhan (Frame by Frame Animation)!
• Trik Lapisan (Layering): Pernah melihat karaktermu tertutup oleh gambar pohon? Gunakan blok "go to [front] layer" untuk memaksa karaktermu selalu berada di lapisan paling depan.
• Efek Grafis: Gunakan blok "change [ghost] effect" untuk membuat karaktermu perlahan-lahan menghilang atau tembus pandang seperti hantu.

Kategori Sound (Warna Merah Muda) untuk Audio:
Jangan biarkan game-mu bisu! Kamu bisa menambahkan musik latar atau efek suara ledakan. Bahkan, kamu bisa merekam suaramu sendiri saat ngobrol, lalu memasukkannya ke dalam animasi percakapan.`,
  },
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DetailMateri({ params }: PageProps) {
  const { id } = await params;
  const materi = dataMateri[id];

  if (!materi) {
    return (
      <div className="container mx-auto px-4 py-20 text-center grow">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">
          Materi Tidak Ditemukan
        </h1>
        <Link href="/materi" className="text-blue-600 underline">
          Kembali ke Daftar Materi
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl grow">
      <Link
        href="/materi"
        className="text-slate-500 hover:text-blue-600 font-medium transition mb-6 inline-block"
      >
        &larr; Kembali ke daftar materi
      </Link>

      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
        <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-sm mb-4 inline-block">
          Materi {id}
        </span>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
          {materi.judul}
        </h1>

        <p className="text-xl text-slate-500 border-b border-slate-100 pb-6 mb-6 font-medium">
          {materi.deskripsi}
        </p>

        <div className="prose prose-lg text-slate-700 min-h-50">
          <p className="leading-relaxed whitespace-pre-line text-lg mb-8">
            {materi.isi}
          </p>

          {/* PEMANGGILAN GAMBAR PERTAMA */}
          {materi.gambar && (
            <div className="mt-8 border-t border-slate-100 pt-8">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                Ilustrasi Visual:
              </h3>
              <img
                src={materi.gambar}
                alt={`${materi.judul} Gambar 1`}
                className="w-full h-auto rounded-xl shadow-md border border-slate-200 mb-6"
              />
            </div>
          )}

          {/* PEMANGGILAN GAMBAR KEDUA (Jika Tersedia) */}
          {materi.gambar2 && (
            <div className="mt-4">
              <img
                src={materi.gambar2}
                alt={`${materi.judul} Gambar 2`}
                className="w-full h-auto rounded-xl shadow-md border border-slate-200 mb-6"
              />
            </div>
          )}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link
            href="/tutorial"
            className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-6 py-3 rounded-xl font-semibold transition w-full sm:w-auto text-center"
          >
            💻 Praktikkan di Tutorial
          </Link>

          {Number(id) < 6 && (
            <Link
              href={`/materi/${Number(id) + 1}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition w-full sm:w-auto text-center shadow-md"
            >
              Lanjut Materi {Number(id) + 1} &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
