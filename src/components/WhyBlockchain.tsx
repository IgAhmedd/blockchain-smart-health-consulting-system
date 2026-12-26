import React from 'react';
import { ShieldCheck, Cpu, Database, Fingerprint, Lock, CheckCheck, RefreshCw, AlertTriangle } from 'lucide-react';

interface WhyBlockchainProps {
  onOpenExplorer: () => void;
}

export const WhyBlockchain: React.FC<WhyBlockchainProps> = ({ onOpenExplorer }) => {
  return (
    <section id="why-blockchain-section" className="py-20 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Architectural Rationale
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Why Blockchain for Healthcare?
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Medical record forgery, unauthorized prescription alteration, and centralized database tampering pose severe clinical risks.
            Blockchain provides mathematical proof of authenticity without compromising patient confidentiality.
          </p>
        </div>

        {/* 6 Key Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-800 text-cyan-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Tamper-Evident Records</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every medical record is converted into a deterministic SHA-256 hash. If even a single comma or dosage digit is altered in SQLite, the computed hash completely diverges from the blockchain anchor.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-800 text-blue-400 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Data Integrity & Off-Chain Storage</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Full medical summaries remain in secure HIPAA-compliant databases, while only the 256-bit cryptographic digest is published on the blockchain, optimizing network scalability and privacy.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-800 text-indigo-400 flex items-center justify-center">
              <Fingerprint className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Transaction History</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Chronological block ordering with timestamps and Merkle trees establishes an irrefutable audit trail of exactly when a consultation occurred and which doctor signed off on the notes.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-400 flex items-center justify-center">
              <CheckCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Instant Verification</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pharmacies, insurance providers, and other healthcare practitioners can instantly verify record authenticity in milliseconds by matching hash references against the ledger.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800 text-purple-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Auditability & Accountability</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Any unauthorized tampering attempt by bad actors or corrupted database administrators is immediately detected by the consensus validation algorithm.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-800 text-amber-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Secure Record References</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              By referencing block heights and transaction IDs, patients retain verifiable ownership of their medical history across disparate hospitals and clinics.
            </p>
          </div>
        </div>

        {/* Side-by-Side Comparison Box */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 text-xs font-semibold border border-cyan-800">
                <span>CORE ACADEMIC HIGHLIGHT</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                How Blockchain Solves the "Centralized DB" Vulnerability
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                In standard databases, an attacker with SQL access can modify records without anyone knowing.
                With our Blockchain Architecture, modifying the SQLite table immediately causes the live SHA-256 hash to mismatch the immutable Block anchor, instantly failing the <strong className="text-cyan-400">/api/blockchain/verify</strong> validation check!
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenExplorer}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
                >
                  Test Live Tampering Simulator in Explorer &rarr;
                </button>
              </div>
            </div>

            {/* Visual Comparison Matrix */}
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/50 space-y-1">
                <div className="flex items-center gap-2 text-red-400 font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Standard Centralized Database (Vulnerable)</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  Database admin or attacker updates <code className="text-red-300">UPDATE health_records SET diagnosis='...'</code>.
                  No external anchor exists. Forgery goes completely undetected.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/50 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCheck className="w-4 h-4" />
                  <span>Smart Health Blockchain System (Tamper-Evident)</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  Any record update recalculates SHA-256. Verification algorithm compares with Block #N transaction hash.
                  System flags: <strong className="text-red-400">⚠ Verification Failed: Hash Mismatch Detected!</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
