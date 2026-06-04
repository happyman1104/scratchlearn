import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
          Selamat Datang Siswa/i <br />
          <span className="text-blue-600">SMP Islam Bahrul Ulum</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600">
          Mari belajar teknologi dan membangun logika pemrograman sejak dini
          dengan cara yang menyenangkan melalui <b>Scratch</b>.
        </p>

        <div className="pt-8">
          <Link
            href="/materi"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg transition transform hover:-translate-y-1 inline-block"
          >
            Mulai Belajar Sekarang
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-blue-600 mb-3">Interaktif</h3>
            <p className="text-slate-600">
              Belajar sambil praktik langsung merangkai blok kode seperti
              bermain puzzle.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              Mudah Dipahami
            </h3>
            <p className="text-slate-600">
              Materi disusun bertahap khusus untuk pemula tanpa perlu mengetik
              kode rumit.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              Membangun Logika
            </h3>
            <p className="text-slate-600">
              Melatih pola pikir sistematis yang sangat berguna di era digital
              saat ini.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
