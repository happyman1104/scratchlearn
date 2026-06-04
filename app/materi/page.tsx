// app/materi/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Materi Pembelajaran | ScratchLearn",
};

const daftarMateri = [
  {
    id: 1,
    judul: "Pengantar Scratch & Logika",
    deskripsi:
      "Memahami konsep dasar pemrograman visual dan pemikiran komputasional.",
  },
  {
    id: 2,
    judul: "Koordinat Kartesius",
    deskripsi:
      "Manajemen objek visual, Sprite, dan pemahaman sistem koordinat.",
  },
  {
    id: 3,
    judul: "Navigasi & Derajat",
    deskripsi:
      "Logika pergerakan absolut vs relatif, serta rotasi objek dengan Motion Block.",
  },
  {
    id: 4,
    judul: "Berbasis Kejadian (Event)",
    deskripsi:
      "Pemicu eksekusi program dan sistem pengiriman pesan (Broadcast).",
  },
  {
    id: 5,
    judul: "Logika & Struktur Kontrol",
    deskripsi:
      "Menerapkan percabangan bersyarat (If-Else) dan perulangan (Loops).",
  },
  {
    id: 6,
    judul: "Multimedia & Visual",
    deskripsi:
      "Pengelolaan kostum karakter, filter grafis, dan lapisan dimensi panggung.",
  },
];

export default function Materi() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
          Materi Pembelajaran
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Pelajari langkah demi langkah dari dasar hingga kamu menguasai logika
          pemrograman.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {daftarMateri.map((materi) => (
          <div
            key={materi.id}
            className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-400 transition group flex flex-col"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
              {materi.id}
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">
              {materi.judul}
            </h2>
            <p className="text-slate-600 mb-6 grow">{materi.deskripsi}</p>

            <Link
              href={`/materi/${materi.id}`}
              className="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 mt-auto"
            >
              Mulai Belajar{" "}
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
