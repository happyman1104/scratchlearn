// app/about/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Tentang Kami | ScratchLearn",
};

export default function About() {
  // Data tim PKM lengkap beserta Rangga dan Ubai
  const timPKM = [
    {
      nama: "Muhammad Rafliansyah",
      peran: "Ketua PKM",
      isKetua: true,
      isDeveloper: false,
    },
    {
      nama: "Ahmad Zakaria Maulana",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Aldefan Julian Syahputra",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Bayu Ardy Saputra",
      peran: "Anggota / Pengembang Web",
      isKetua: false,
      isDeveloper: true,
    },
    {
      nama: "Khoirul Insanul Hamdi",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Muhammad Fikri",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Muhammad Harsyah",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Muhammad Ihsanul Hadi",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Rangga Rasendriya",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
    {
      nama: "Ubaidillah",
      peran: "Anggota",
      isKetua: false,
      isDeveloper: false,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl grow">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 border-b pb-4">
          Tentang <span className="text-blue-600">ScratchLearn</span>
        </h1>

        <div className="space-y-6 text-lg text-slate-700 leading-relaxed mb-10">
          <p>
            <strong>ScratchLearn</strong> adalah media pembelajaran interaktif
            berbasis web yang dirancang khusus untuk meningkatkan pemahaman
            teknologi dan logika pemrograman dasar bagi siswa/i di{" "}
            <strong>SMP Islam Bahrul Ulum</strong>.
          </p>
          <p>
            Aplikasi ini merupakan luaran (produk) dari kegiatan Pengabdian
            Kepada Masyarakat (PKM) yang dikembangkan agar siswa dapat belajar
            dengan cara yang terarah, menyenangkan, dan berpusat pada satu
            platform digital.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-4">
          Tim Pengembang (PKM)
        </h2>

        <div className="bg-blue-50/30 p-6 md:p-8 rounded-xl border border-blue-100 mb-8 shadow-sm">
          <h3 className="font-bold text-blue-900 text-xl mb-1">
            Program Studi Teknik Informatika
          </h3>
          <p className="text-blue-600 font-medium mb-8">Universitas Pamulang</p>

          <ul className="space-y-4 text-slate-800 text-lg">
            {timPKM.map((anggota, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center gap-2 md:gap-3"
              >
                <span className="text-xl md:text-2xl">
                  {anggota.isDeveloper ? "👨‍💻" : "🧑‍💻"}
                </span>
                <strong className="text-slate-800">{anggota.nama}</strong>

                {/* Logika warna label: Biru untuk Ketua, Hijau untuk Web Developer, Abu-abu untuk Anggota */}
                <span
                  className={`text-sm md:text-base px-2 py-0.5 rounded-md font-medium transition-all mt-1 md:mt-0 ${
                    anggota.isKetua
                      ? "bg-blue-100 text-blue-700 border border-blue-200 shadow-sm"
                      : anggota.isDeveloper
                        ? "bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-sm"
                        : "text-slate-400"
                  }`}
                >
                  ({anggota.peran})
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/"
            className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition shadow-md inline-block"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
