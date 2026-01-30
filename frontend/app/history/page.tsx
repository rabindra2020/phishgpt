"use client";

import { useEffect, useState } from 'react';
import { getHistory } from '@/lib/api';
import ScanResultCard from '@/components/ScanResultCard';
import { Loader2, History as HistoryIcon, ShieldAlert } from 'lucide-react';

export default function HistoryPage() {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getHistory(20);
                setHistory(data);
            } catch (err) {
                console.error('Failed to fetch history', err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen pt-20 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-12">
                    <div className="p-3 bg-blue-500/10 rounded-2xl">
                        <HistoryIcon className="w-8 h-8 text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-slate-100">Scan History</h1>
                        <p className="text-slate-400">Review historical analysis and threat trends.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
                    </div>
                ) : history.length > 0 ? (
                    <div className="grid grid-cols-1 gap-12">
                        {history.map((item, idx) => (
                            <ScanResultCard key={idx} result={item} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-slate-950/50 rounded-3xl border border-slate-800">
                        <ShieldAlert className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-500">No scans found yet.</h3>
                        <p className="text-slate-600">Start your first scan from the home page.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
