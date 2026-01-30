"use client";

import Link from 'next/link';
import { Shield } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-white/5 py-12">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <Shield className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-semibold text-white">PhishGPT</span>
                    </Link>

                    {/* Links */}
                    <div className="flex items-center gap-6 text-sm text-slate-400">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-white transition-colors">Docs</Link>
                        <Link href="#" className="hover:text-white transition-colors">Contact</Link>
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} PhishGPT. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
