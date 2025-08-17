import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// ✅ metadata allowed here because this is a Server Component
export const metadata: Metadata = {
  title: "LearnAI - Educational AI Tools",
  description:
    "AI-powered learning tools: Flashcard Maker, Quiz Generator, and Study Buddy",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-indigo-100 via-pink-100 to-yellow-100 text-gray-900`}>
        <div className="min-h-screen flex flex-col items-center justify-center p-6">
          {children}
        </div>
      </body>
    </html>
  );
}
