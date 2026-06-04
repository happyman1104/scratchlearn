import Link from "next/link";

export const metadata = {
  title: "Mini Project | ScratchLearn",
};

export default function MiniProject() {
  const projects = [
    {
      id: 1,
      title: "Animasi Karakter Bergerak",
      level: "Mudah",
      description:
        "Buatlah sebuah karakter (Sprite) yang bisa berjalan bolak-balik dari ujung kiri ke ujung kanan layar secara terus-menerus.",
      challenge:
        "Tambahkan suara latar belakang atau ganti warna (looks) karakter setiap kali ia menabrak ujung layar!",
      icon: "🚶‍♂️",
    },
    {
      id: 2,
      title: "Cerita Interaktif Sederhana",
      level: "Menengah",
      description:
        "Buat percakapan antara dua karakter. Gunakan blok 'broadcast' atau fitur 'wait' agar percakapan mereka bergantian dan tidak saling bertabrakan.",
      challenge:
        "Ganti latar belakang (Backdrop) di tengah-tengah cerita untuk menunjukkan pergantian lokasi!",
      icon: "💬",
    },
    {
      id: 3,
      title: "Game Tangkap Objek",
      level: "Sulit",
      description:
        "Buatlah game sederhana di mana sebuah mangkuk/keranjang bisa digerakkan ke kanan dan kiri menggunakan panah keyboard untuk menangkap apel yang jatuh dari atas.",
      challenge:
        "Tambahkan variabel 'Skor' yang bertambah 1 setiap kali apel tertangkap!",
      icon: "🍎",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
          Tantangan Akhir
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-4">
          Mini Project Scratch
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Saatnya menguji kreativitasmu! Pilih salah satu dari tantangan di
          bawah ini dan buatlah karyamu sendiri di Scratch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-400 transition flex flex-col h-full"
          >
            <div className="text-5xl mb-6">{proj.icon}</div>

            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">{proj.title}</h2>
            </div>

            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold w-max mb-4 
              ${
                proj.level === "Mudah"
                  ? "bg-green-100 text-green-700"
                  : proj.level === "Menengah"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
              }`}
            >
              Tingkat: {proj.level}
            </span>

            <p className="text-slate-600 mb-6 grow">{proj.description}</p>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-auto">
              <p className="text-sm text-slate-700">
                <strong className="text-blue-600">🌟 Tantangan Ekstra:</strong>{" "}
                <br />
                {proj.challenge}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <a
          href="https://scratch.mit.edu/projects/editor/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg transition inline-block"
        >
          Buka Scratch & Mulai Berkarya 🚀
        </a>
      </div>
    </div>
  );
}
