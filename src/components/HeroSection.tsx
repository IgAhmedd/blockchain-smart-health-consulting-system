import React from 'react';
import { ShieldCheck, Cpu, ArrowRight, Activity, Lock, Database, CheckCircle2, FileCheck, Stethoscope, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onExploreDoctors: () => void;
  onExploreBlockchain: () => void;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreDoctors,
  onExploreBlockchain,
  onOpenConsultation,
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 border-b border-slate-800">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-400 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>ACADEMIC MINI PROJECT • BLOCKCHAIN (BC) • B.TECH AI & DS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Smart Healthcare.{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                Secure Records.
              </span>{' '}
              Trusted Technology.
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              An intelligent healthcare consulting platform powered by secure digital records and blockchain-based verification.
              Experience doctor appointments, verified digital prescriptions, and immutable SHA-256 cryptographic auditability.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="btn-hero-get-started"
                onClick={onOpenConsultation}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="btn-hero-explore-doctors"
                onClick={onExploreDoctors}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-semibold text-sm border border-slate-700 transition-all hover:-translate-y-0.5"
              >
                <Stethoscope className="w-4 h-4 text-cyan-400" />
                <span>Explore Doctors</span>
              </button>

              <button
                id="btn-hero-blockchain"
                onClick={onExploreBlockchain}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 font-semibold text-sm border border-cyan-800/60 transition-all"
              >
                <Cpu className="w-4 h-4" />
                <span>Blockchain Ledger</span>
              </button>
            </div>

            {/* Mini Trust Checklist */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800/80 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>SHA-256 Fingerprints</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Plaintext Exposure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Tamper-Evident Proof</span>
              </div>
            </div>
          </div>

          {/* Right Hero Graphic Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 p-6 shadow-2xl backdrop-blur-xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                    Node Validator #1 • Active
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
                  PoW Target: 00...
                </span>
              </div>

              {/* Simulated Live Block Card */}
              <div className="space-y-3.5 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>LATEST MINED BLOCK</span>
                    <span className="text-cyan-400 font-bold">BLOCK #2</span>
                  </div>
                  <div className="text-slate-300 truncate">
                    <span className="text-slate-500">Hash: </span>
                    00a7b4f912e6988d3f1a0942c5...
                  </div>
                  <div className="text-slate-400 truncate">
                    <span className="text-slate-500">Prev: </span>
                    0082c19e7a892b104dc4459f...
                  </div>
                </div>

                {/* Health Record Transaction Anchor */}
                <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/50 space-y-1.5">
                  <div className="flex items-center justify-between text-cyan-300 font-semibold text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5" />
                      HEALTH RECORD ANCHOR
                    </span>
                    <span className="text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                      ✓ VERIFIED
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px] font-sans">
                    Patient: <strong className="text-white">Narendra (Age 19)</strong> • Doctor: Dr. Priya Sharma (Cardiology)
                  </p>
                  <p className="text-[10px] text-slate-400 break-all">
                    SHA-256: 4f8d9b1c2e3a5f60718293a4b5c6d7e8f901a2b3c4d5e6f7...
                  </p>
                </div>

                {/* Live Architecture Metric Pill */}
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
                  <span className="text-slate-400">Consensus Mechanism:</span>
                  <span className="text-slate-200 font-semibold">Proof of Work (SHA-256)</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
                  <span className="text-slate-400">Storage Architecture:</span>
                  <span className="text-slate-200 font-semibold">SQLite (Data) + Ledger (Hashes)</span>
                </div>
              </div>

              {/* Bottom Quick Test Banner */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Tamper detection enabled</span>
                <button
                  onClick={onExploreBlockchain}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline flex items-center gap-1"
                >
                  Launch Cryptographic Explorer &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
