"use client";

import { useState } from 'react';
import ScanForm from '@/components/ScanForm';
import ScanResultCard from '@/components/ScanResultCard';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Brain, Sparkles } from 'lucide-react';

export default function Home() {
  const [result, setResult] = useState<any>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Hero Section */}
          <section className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="badge mb-6 mx-auto"
            >
              <div className="pulse-dot" />
              <span>AI-Powered Security</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-display text-white text-glow mb-6"
            >
              Detect Phishing with{' '}
              <span className="text-gradient">Neural Intelligence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
            >
              Analyze URLs and emails in real-time with our advanced AI. Get instant threat assessments and detailed forensic reports.
            </motion.p>
          </section>

          {/* Scanner Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-20"
          >
            <ScanForm onResult={setResult} />
          </motion.section>

          {/* Results Section */}
          {result && (
            <motion.section
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-20"
            >
              <ScanResultCard result={result} />
            </motion.section>
          )}

          {/* Features Section */}
          {!result && (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="grid md:grid-cols-3 gap-6">
                <FeatureCard
                  icon={<Brain className="w-6 h-6 text-blue-400" />}
                  title="Neural Analysis"
                  description="Deep learning models trained on millions of phishing samples for accurate detection."
                />
                <FeatureCard
                  icon={<Sparkles className="w-6 h-6 text-violet-400" />}
                  title="Instant Results"
                  description="Get comprehensive threat assessments in under a second with detailed explanations."
                />
                <FeatureCard
                  icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />}
                  title="Enterprise Ready"
                  description="Production-grade security with 99.9% uptime and SOC 2 compliance."
                />
              </div>
            </motion.section>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card p-6 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
