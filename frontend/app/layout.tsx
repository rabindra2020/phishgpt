import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "PhishGPT | AI-Powered Explainable Phishing Detection",
  description: "Detect phishing emails and malicious URLs with human-readable explanations powered by hybrid AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased text-slate-200">
        <Navbar />
        {children}
        <footer className="py-12 border-t border-slate-900 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm">
              &copy; 2026 PhishGPT. Built for security awareness and research.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
