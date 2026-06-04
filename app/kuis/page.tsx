"use client";

import { useState } from "react";
import Link from "next/link";

export default function Kuis() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);

  // Daftar 10 Soal Kuis Scratch
  const questions = [
    {
      questionText:
        "Apa sebutan untuk karakter atau objek yang kita gerakkan di dalam Scratch?",
      answerOptions: [
        { answerText: "Avatar", isCorrect: false },
        { answerText: "Sprite", isCorrect: true },
        { answerText: "Player", isCorrect: false },
        { answerText: "Hero", isCorrect: false },
      ],
    },
    {
      questionText: "Apa fungsi utama dari blok bergambar Bendera Hijau ?",
      answerOptions: [
        { answerText: "Menghapus semua kode", isCorrect: false },
        { answerText: "Menyimpan proyek", isCorrect: false },
        { answerText: "Memulai jalannya program/animasi", isCorrect: true },
        { answerText: "Menghentikan karakter", isCorrect: false },
      ],
    },
    {
      questionText:
        "Blok kode dengan kategori warna Biru (Motion) berfungsi untuk mengatur...",
      answerOptions: [
        { answerText: "Suara karakter", isCorrect: false },
        { answerText: "Warna latar belakang", isCorrect: false },
        { answerText: "Pergerakan dan posisi karakter", isCorrect: true },
        { answerText: "Logika perulangan", isCorrect: false },
      ],
    },
    {
      questionText:
        "Jika kita ingin membuat karakter bergerak terus-menerus tanpa henti, blok apa yang kita gunakan?",
      answerOptions: [
        { answerText: "Forever (Control)", isCorrect: true },
        { answerText: "Move 10 steps (Motion)", isCorrect: false },
        { answerText: "Repeat 10 (Control)", isCorrect: false },
        { answerText: "Wait 1 seconds (Control)", isCorrect: false },
      ],
    },
    {
      questionText:
        "Gambar latar belakang pada area panggung Scratch disebut dengan istilah?",
      answerOptions: [
        { answerText: "Background", isCorrect: false },
        { answerText: "Wallpaper", isCorrect: false },
        { answerText: "Stage", isCorrect: false },
        { answerText: "Backdrop", isCorrect: true },
      ],
    },
    {
      questionText:
        "Tombol berwarna Merah berbentuk segi delapan (🛑) di area kanan atas berfungsi untuk?",
      answerOptions: [
        { answerText: "Menghapus sprite", isCorrect: false },
        {
          answerText: "Menghentikan semua skrip yang sedang berjalan",
          isCorrect: true,
        },
        { answerText: "Merekam suara", isCorrect: false },
        { answerText: "Memperbesar layar", isCorrect: false },
      ],
    },
    {
      questionText:
        "Bagaimana cara membuat karakter memantul ketika menabrak ujung layar?",
      answerOptions: [
        { answerText: "Gunakan blok 'if on edge, bounce'", isCorrect: true },
        { answerText: "Gunakan blok 'turn 15 degrees'", isCorrect: false },
        {
          answerText: "Gunakan blok 'go to random position'",
          isCorrect: false,
        },
        { answerText: "Gunakan blok 'hide'", isCorrect: false },
      ],
    },
    {
      questionText:
        "Blok 'say Hello! for 2 seconds' terdapat pada kategori warna apa?",
      answerOptions: [
        { answerText: "Kuning (Events)", isCorrect: false },
        { answerText: "Ungu (Looks)", isCorrect: true },
        { answerText: "Pink (Sound)", isCorrect: false },
        { answerText: "Biru Muda (Sensing)", isCorrect: false },
      ],
    },
    {
      questionText: "Scratch menggunakan pendekatan pemrograman berbasis...",
      answerOptions: [
        { answerText: "Teks (Mengetik kode)", isCorrect: false },
        { answerText: "Angka biner", isCorrect: false },
        { answerText: "Visual Blok (Drag and Drop)", isCorrect: true },
        { answerText: "Suara", isCorrect: false },
      ],
    },
    {
      questionText:
        "Di mana tempat kita menyusun dan menempelkan blok-blok kode?",
      answerOptions: [
        { answerText: "Area Stage (Panggung)", isCorrect: false },
        { answerText: "Area Block Palette (Palet Blok)", isCorrect: false },
        { answerText: "Area Backdrop", isCorrect: false },
        {
          answerText: "Area Script / Workspace (Ruang Kerja)",
          isCorrect: true,
        },
      ],
    },
  ];

  // Logika saat jawaban diklik
  const handleAnswerOptionClick = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(score + 10); // Tambah nilai 10 untuk setiap jawaban benar
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  // Logika untuk mengulang kuis
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 flex justify-center items-center min-h-[80vh]">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
        {showScore ? (
          /* Tampilan Hasil Akhir */
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">
              Kuis Selesai! 🎉
            </h2>
            <div className="py-8">
              <span className="text-6xl font-extrabold text-blue-600">
                {score}
              </span>
              <span className="text-2xl text-slate-500 font-medium">
                {" "}
                / 100
              </span>
            </div>

            <p className="text-lg text-slate-600">
              {score >= 80
                ? "Luar Biasa! Pemahaman kamu tentang Scratch sudah sangat baik."
                : score >= 50
                  ? "Bagus! Terus berlatih agar kamu semakin mahir."
                  : "Jangan menyerah! Yuk, baca materinya lagi dan coba kembali."}
            </p>

            <div className="pt-6 flex justify-center gap-4">
              <button
                onClick={resetQuiz}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl transition"
              >
                Coba Lagi
              </button>
              <Link
                href="/materi"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-8 rounded-xl transition"
              >
                Kembali ke Materi
              </Link>
            </div>
          </div>
        ) : (
          /* Tampilan Soal Kuis */
          <>
            <div className="mb-8 flex justify-between items-end border-b border-slate-100 pb-4">
              <div>
                <span className="text-orange-500 font-bold tracking-wider text-sm uppercase">
                  Kuis Pemahaman
                </span>
                <h2 className="text-2xl font-bold text-slate-800 mt-1">
                  Soal {currentQuestion + 1} dari {questions.length}
                </h2>
              </div>
              <span className="text-slate-500 font-medium">
                Skor Sementara: {score}
              </span>
            </div>

            <div className="mb-8">
              <p className="text-xl text-slate-700 font-medium leading-relaxed">
                {questions[currentQuestion].questionText}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {questions[currentQuestion].answerOptions.map(
                (answerOption, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleAnswerOptionClick(answerOption.isCorrect)
                    }
                    className="w-full text-left bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 p-4 rounded-xl text-lg text-slate-700 font-medium transition transform hover:-translate-y-0.5"
                  >
                    {answerOption.answerText}
                  </button>
                ),
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
