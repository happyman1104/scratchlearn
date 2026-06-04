// app/tentang-scratch/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Tentang Scratch | ScratchLearn",
};

export default function TentangScratch() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 border-b pb-4">
          Apa itu <span className="text-blue-600">Scratch?</span>
        </h1>

        <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
          <p>
            Scratch adalah bahasa pemrograman visual yang dikembangkan oleh MIT
            Media Lab. Berbeda dengan bahasa pemrograman teks yang mengharuskan
            kita mengetik kode secara manual, Scratch menggunakan pendekatan
            blok visual.
          </p>
          <p>
            Bayangkan seperti menyusun kepingan puzzle atau lego. Kamu tinggal
            menarik dan melepaskan (drag-and-drop) blok-blok perintah untuk
            membuat animasi, cerita interaktif, hingga game buatanmu sendiri!
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">
            Mengapa Belajar Scratch?
          </h2>
          <ul className="list-disc list-inside space-y-3 bg-blue-50 p-6 rounded-xl text-blue-900">
            <li>
              <strong>Melatih Logika:</strong> Membantu berpikir sistematis dan
              terstruktur dalam memecahkan masalah.
            </li>
            <li>
              <strong>Mudah Dipahami:</strong> Tidak perlu menghafal *syntax*
              atau kode teks yang rumit.
            </li>
            <li>
              <strong>Kreativitas Tanpa Batas:</strong> Kamu bebas mendesain
              karakter (*Sprite*) dan latar belakang (*Backdrop*) sesukamu.
            </li>
            <li>
              <strong>Sangat Menyenangkan:</strong> Hasil dari kode yang disusun
              bisa langsung dilihat animasinya!
            </li>
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/materi"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Lanjut ke Daftar Materi
          </Link>
        </div>
      </div>
    </div>
  );
}
