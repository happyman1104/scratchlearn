import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScratchLearn | SMP Islam Bahrul Ulum",
  description:
    "Media pembelajaran interaktif berbasis Scratch untuk siswa SMP Islam Bahrul Ulum.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${inter.className} bg-slate-50 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="grow">{children}</main>
        <footer className="bg-slate-800 text-white text-center p-4 mt-8">
          <p>© 2026 Tim PKM Teknik Informatika. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
