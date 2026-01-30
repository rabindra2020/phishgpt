"use client";

import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ResultProps {
    result: {
        input: string;
        type: string;
        score: number;
        explanation: string;
        threat_level: string;
    };
}

export default function ScanResultCard({ result }: ResultProps) {
    const score = Math.round(result.score);

    const getConfig = () => {
        if (score > 70) return {
            color: 'text-red-400',
            bg: 'bg-red-500/10',
            border: 'border-red-500/20',
            icon: <ShieldAlert className="w-8 h-8 text-red-400" />,
            label: 'High Risk'
        };
        if (score > 40) return {
            color: 'text-amber-400',
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/20',
            icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
            label: 'Medium Risk'
        };
        return {
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
            label: 'Low Risk'
        };
    };

    const config = getConfig();

    const reportUrl = `/report?input=${encodeURIComponent(result.input)}&type=${result.type}&score=${result.score}&explanation=${encodeURIComponent(result.explanation)}&threat_level=${result.threat_level}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8"
        >
            <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Score Circle */}
                <div className="flex-shrink-0">
                    <div className={`w-32 h-32 rounded-full ${config.bg} ${config.border} border-2 flex flex-col items-center justify-center`}>
                        <span className={`text-4xl font-bold ${config.color}`}>{score}</span>
                        <span className="text-xs text-slate-400 uppercase tracking-wider">Score</span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left space-y-4">
                    {/* Status Badge */}
                    <div className="flex items-center justify-center md:justify-start gap-3">
                        {config.icon}
                        <span className={`text-lg font-semibold ${config.color}`}>{config.label}</span>
                    </div>

                    {/* URL/Input */}
                    <p className="text-white font-medium break-all">{result.input}</p>

                    {/* Explanation */}
                    <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                        <p className="text-slate-300 text-sm leading-relaxed">
                            <span className="text-blue-400 font-medium">AI Analysis: </span>
                            {result.explanation}
                        </p>
                    </div>

                    {/* Action */}
                    <Link href={reportUrl} className="btn-primary mt-4 group inline-flex">
                        View Full Report
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
