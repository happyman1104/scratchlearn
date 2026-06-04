"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 p-4 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-wider">
          ScratchLearn
        </Link>

        {/* Tombol Hamburger untuk Layar HP */}
        <button
          className="md:hidden block focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>

        {/* Menu Desktop (Layar Lebar) */}
        <div className="hidden md:flex space-x-6 font-medium text-base">
          <Link
            href="/tentang-scratch"
            className="hover:text-yellow-300 transition"
          >
            Tentang Scratch
          </Link>
          <Link href="/materi" className="hover:text-yellow-300 transition">
            Materi
          </Link>
          <Link href="/tutorial" className="hover:text-yellow-300 transition">
            Tutorial
          </Link>
          <Link href="/kuis" className="hover:text-yellow-300 transition">
            Kuis
          </Link>
          <Link href="/project" className="hover:text-yellow-300 transition">
            Mini Project
          </Link>
          <Link href="/about" className="hover:text-yellow-300 transition">
            Tentang Kami
          </Link>
        </div>
      </div>

      {/* Menu Dropdown Mobile (Layar HP) */}
      {isOpen && (
        <div className="md:hidden flex flex-col space-y-4 mt-4 pt-4 border-t border-blue-500 font-medium">
          <Link
            href="/tentang-scratch"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Tentang Scratch
          </Link>
          <Link
            href="/materi"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Materi
          </Link>
          <Link
            href="/tutorial"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Tutorial
          </Link>
          <Link
            href="/kuis"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Kuis
          </Link>
          <Link
            href="/project"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Mini Project
          </Link>
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Tentang Kami
          </Link>
        </div>
      )}
    </nav>
  );
}
