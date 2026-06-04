// app/tutorial/page.tsx
"use client";

import { useState } from "react";

// Struktur data tutorial menggunakan ID Video YouTube Bahasa Indonesia Terpilih
const daftarTutorial = [
  {
    id: 1,
    judul: "Membuat Animasi Karakter Bergerak",
    deskripsi:
      "Panduan lengkap membuat karakter (Sprite) berjalan bolak-balik di panggung secara terus-menerus.",
    videoId: "E6akIm7H_eQ",
    tips: [
      "Gunakan kategori Motion (Warna Biru) untuk mengatur pergerakan.",
      "Pastikan memasukkan blok 'if on edge, bounce' agar karakter otomatis berbalik arah saat menabrak ujung layar.",
      "Bungkus semua blok gerakan di dalam rahang 'forever' agar animasi berjalan tanpa henti.",
    ],
  },
  {
    id: 2,
    judul: "Membuat Cerita Interaktif",
    deskripsi:
      "Belajar membuat percakapan seru antara dua karakter yang saling menjawab secara bergantian.",
    videoId: "3vP_u-SEQjM",
    tips: [
      "Tambahkan dua Sprite sekaligus ke dalam panggung dan atur posisi mereka agar saling berhadapan.",
      "Gunakan blok 'say [teks] for 2 seconds' dari kategori Looks (Warna Ungu) untuk memunculkan teks komik.",
      "Gunakan blok 'wait [detik] seconds' dari kategori Control agar percakapan tidak bertabrakan dan bergantian secara logis.",
    ],
  },
  {
    id: 3,
    judul: "Membuat Game Tangkap Bola",
    deskripsi:
      "Belajar membuat logika game sederhana di mana pemain mengendalikan mangkuk untuk menangkap bola yang jatuh.",
    videoId: "eGnlXbDLfkI",
    tips: [
      "Gunakan Sprite 'Ball' (Bola) dan 'Bowl' (Mangkuk Penampung).",
      "Gunakan sensor perintah 'set x to [mouse x]' agar mangkuk bisa digerakkan mengikuti arah kursor mouse.",
      "Gunakan logika pengkondisian 'if touching [Bowl] then' untuk mendeteksi kapan bola berhasil ditangkap dan menambah skor.",
    ],
  },
];

export default function Tutorial() {
  const [activeTutorial, setActiveTutorial] = useState(0);

  const currentTutorial = daftarTutorial[activeTutorial];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl grow">
      <div className="text-center mb-12">
        <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
          Laboratorium Praktik
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2 mb-4">
          Tutorial Video Proyek
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Tonton video panduan di bawah ini dan ikuti setiap langkahnya langsung
          di dalam editor Scratch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* MENU SELEKSI TUTORIAL (SEBELAH KIRI) */}
        <div className="lg:col-span-1 space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
            Daftar Proyek
          </h2>
          {daftarTutorial.map((tut, index) => (
            <button
              key={tut.id}
              onClick={() => setActiveTutorial(index)}
              className={`w-full text-left p-4 rounded-xl font-bold transition flex items-start gap-3 border
                ${
                  activeTutorial === index
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0
                ${activeTutorial === index ? "bg-white text-blue-600" : "bg-slate-100 text-slate-500"}`}
              >
                {tut.id}
              </span>
              <span className="text-sm md:text-base leading-snug">
                {tut.judul}
              </span>
            </button>
          ))}
        </div>

        {/* AREA PEMUTAR VIDEO & CATATAN (SEBELAH KANAN) */}
        <div className="lg:col-span-3 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-2">
                {currentTutorial.judul}
              </h2>
              <p className="text-slate-500 text-base md:text-lg">
                {currentTutorial.deskripsi}
              </p>
            </div>

            {/* BINGKAI PEMUTAR VIDEO YOUTUBE */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md border border-slate-200 bg-black">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${currentTutorial.videoId}?rel=0`}
                title={currentTutorial.judul}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* KOTAK TIPS & RINGKASAN LOGIKA DI BAWAH VIDEO */}
          <div className="mt-8 bg-amber-50 rounded-xl p-6 border border-amber-200">
            <h3 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
              💡 Ringkasan Logika Penting:
            </h3>
            <ul className="list-disc list-inside space-y-2 text-amber-950 font-medium text-base">
              {currentTutorial.tips.map((tip, idx) => (
                <li key={idx} className="leading-relaxed">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
