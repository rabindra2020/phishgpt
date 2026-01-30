"use client";

import { useState } from 'react';
import { Search, Mail, Loader2, AlertCircle } from 'lucide-react';

interface ScanFormProps {
    onResult: (result: any) => void;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ScanForm({ onResult }: ScanFormProps) {
    const [input, setInput] = useState('');
    const [type, setType] = useState<'url' | 'email'>('url');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_BASE_URL}/scan`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: type,
                    content: input.trim()
                }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.detail || `Server error: ${response.status}`);
            }

            const result = await response.json();

            // Map API response to expected format
            onResult({
                input: result.input,
                type: result.type,
                score: result.score,
                explanation: result.explanation,
                threat_level: result.threat_level
            });
        } catch (err: any) {
            console.error('Scan error:', err);
            if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
                setError('Cannot connect to the server. Make sure the backend is running on http://localhost:8000');
            } else {
                setError(err.message || 'Analysis failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card p-8">
            {/* Tabs */}
            <div className="flex gap-2 mb-6">
                <TabButton
                    active={type === 'url'}
                    onClick={() => setType('url')}
                    icon={<Search className="w-4 h-4" />}
                >
                    URL
                </TabButton>
                <TabButton
                    active={type === 'email'}
                    onClick={() => setType('email')}
                    icon={<Mail className="w-4 h-4" />}
                >
                    Email
                </TabButton>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                {type === 'url' ? (
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter URL to analyze (e.g., https://example.com)"
                        className="input-premium"
                        disabled={loading}
                    />
                ) : (
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste email content to analyze..."
                        rows={4}
                        className="input-premium resize-none"
                        disabled={loading}
                    />
                )}

                {error && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Analyzing...
                        </>
                    ) : (
                        <>
                            <Search className="w-5 h-5" />
                            Analyze {type === 'url' ? 'URL' : 'Email'}
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}

function TabButton({ active, onClick, icon, children }: {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${active
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
        >
            {icon}
            {children}
        </button>
    );
}
