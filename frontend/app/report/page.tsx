"use client";

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    ShieldAlert,
    ShieldCheck,
    AlertTriangle,
    Globe,
    Mail,
    Clock,
    Fingerprint,
    AlertCircle,
    CheckCircle,
    XCircle,
    ExternalLink,
    Copy,
    Download
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface ReportData {
    input: string;
    type: string;
    score: number;
    explanation: string;
    threat_level: string;
    timestamp: string;
    indicators: {
        name: string;
        status: 'danger' | 'warning' | 'safe';
        description: string;
    }[];
    recommendations: string[];
    technicalDetails: {
        label: string;
        value: string;
    }[];
}

export default function ReportPage() {
    const searchParams = useSearchParams();
    const [report, setReport] = useState<ReportData | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // Get data from URL params
        const input = searchParams.get('input') || '';
        const type = searchParams.get('type') || 'url';
        const score = parseFloat(searchParams.get('score') || '0');
        const explanation = searchParams.get('explanation') || '';
        const threat_level = searchParams.get('threat_level') || 'Low';

        // Generate mock detailed report
        const mockReport: ReportData = {
            input,
            type,
            score,
            explanation,
            threat_level,
            timestamp: new Date().toISOString(),
            indicators: [
                {
                    name: 'Domain Age',
                    status: score > 70 ? 'danger' : score > 40 ? 'warning' : 'safe',
                    description: score > 70 ? 'Domain registered less than 30 days ago' : 'Domain has been active for over 1 year'
                },
                {
                    name: 'SSL Certificate',
                    status: score > 60 ? 'warning' : 'safe',
                    description: score > 60 ? 'Certificate issued by unknown authority' : 'Valid certificate from trusted CA'
                },
                {
                    name: 'URL Structure',
                    status: score > 50 ? 'danger' : 'safe',
                    description: score > 50 ? 'Suspicious subdomain patterns detected' : 'Standard URL structure'
                },
                {
                    name: 'Content Analysis',
                    status: score > 70 ? 'danger' : score > 40 ? 'warning' : 'safe',
                    description: score > 70 ? 'Phishing keywords and urgent language detected' : 'Content appears legitimate'
                },
                {
                    name: 'Reputation Score',
                    status: score > 60 ? 'danger' : 'safe',
                    description: score > 60 ? 'Listed in threat intelligence databases' : 'No negative reputation found'
                }
            ],
            recommendations: score > 70
                ? [
                    'Do not click any links or download attachments',
                    'Do not enter any personal information',
                    'Report this to your IT security team',
                    'Block the sender/domain in your email client',
                    'If you clicked any links, change your passwords immediately'
                ]
                : score > 40
                    ? [
                        'Verify the sender through an official channel',
                        'Hover over links to check actual destinations',
                        'Look for spelling errors or unusual requests',
                        'When in doubt, contact the supposed sender directly'
                    ]
                    : [
                        'This appears safe, but always stay vigilant',
                        'Keep your security software updated',
                        'Report any suspicious behavior if observed'
                    ],
            technicalDetails: [
                { label: 'Analysis ID', value: `PHG-${Date.now().toString(36).toUpperCase()}` },
                { label: 'Scan Duration', value: '1.2 seconds' },
                { label: 'AI Model', value: 'PhishGPT Neural v2.1' },
                { label: 'Database Version', value: '2026.01.30' },
                { label: 'Threat Signatures Checked', value: '1,247,893' }
            ]
        };

        setReport(mockReport);
    }, [searchParams]);

    const getConfig = (score: number) => {
        if (score > 70) return {
            color: 'text-red-400',
            bg: 'bg-red-500/10',
            border: 'border-red-500/20',
            icon: <ShieldAlert className="w-12 h-12 text-red-400" />,
            label: 'High Risk'
        };
        if (score > 40) return {
            color: 'text-amber-400',
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/20',
            icon: <AlertTriangle className="w-12 h-12 text-amber-400" />,
            label: 'Medium Risk'
        };
        return {
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            icon: <ShieldCheck className="w-12 h-12 text-emerald-400" />,
            label: 'Low Risk'
        };
    };

    const copyToClipboard = () => {
        if (report) {
            navigator.clipboard.writeText(JSON.stringify(report, null, 2));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!report) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-slate-400">Loading report...</div>
            </div>
        );
    }

    const config = getConfig(report.score);

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Scanner
                    </Link>

                    <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-2">Threat Analysis Report</h1>
                            <p className="text-slate-400 text-sm">
                                Generated on {new Date(report.timestamp).toLocaleString()}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={copyToClipboard}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-sm"
                            >
                                <Copy className="w-4 h-4" />
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all text-sm">
                                <Download className="w-4 h-4" />
                                Export PDF
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Summary Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card p-6 mb-6"
                >
                    <div className="flex items-center gap-6">
                        <div className={`w-24 h-24 rounded-2xl ${config.bg} ${config.border} border flex items-center justify-center`}>
                            <span className={`text-3xl font-bold ${config.color}`}>{Math.round(report.score)}</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                {config.icon}
                                <span className={`text-xl font-semibold ${config.color}`}>{config.label}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                                {report.type === 'url' ? <Globe className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                                <span className="uppercase text-xs font-medium">{report.type} Analysis</span>
                            </div>
                            <p className="text-white font-medium break-all">{report.input}</p>
                        </div>
                    </div>
                </motion.div>

                {/* AI Explanation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="card p-6 mb-6"
                >
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Fingerprint className="w-5 h-5 text-blue-400" />
                        AI Analysis
                    </h2>
                    <p className="text-slate-300 leading-relaxed">{report.explanation}</p>
                </motion.div>

                {/* Threat Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card p-6 mb-6"
                >
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-blue-400" />
                        Threat Indicators
                    </h2>
                    <div className="space-y-3">
                        {report.indicators.map((indicator, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5"
                            >
                                {indicator.status === 'danger' && <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
                                {indicator.status === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />}
                                {indicator.status === 'safe' && <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                                <div className="flex-1">
                                    <p className="text-white font-medium text-sm">{indicator.name}</p>
                                    <p className="text-slate-400 text-xs">{indicator.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Recommendations */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="card p-6 mb-6"
                >
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-blue-400" />
                        Recommendations
                    </h2>
                    <ul className="space-y-2">
                        {report.recommendations.map((rec, index) => (
                            <li key={index} className="flex items-start gap-3 text-slate-300 text-sm">
                                <span className="w-6 h-6 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                                    {index + 1}
                                </span>
                                {rec}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Technical Details */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="card p-6"
                >
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-400" />
                        Technical Details
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {report.technicalDetails.map((detail, index) => (
                            <div key={index} className="p-3 rounded-lg bg-slate-900/50">
                                <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{detail.label}</p>
                                <p className="text-white text-sm font-medium">{detail.value}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
