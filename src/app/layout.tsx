import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Tic Tac Toe",
  description: "Two-player tic tac toe with live scoreboard, built on Next.js.",
  openGraph: {
    title: "Next Tic Tac Toe",
    description: "Play a responsive, animated tic tac toe game built with Next.js.",
    url: "https://agentic-c3fcc996.vercel.app",
    siteName: "Next Tic Tac Toe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Tic Tac Toe",
    description: "Responsive browser tic tac toe with scoreboard and win highlights.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
