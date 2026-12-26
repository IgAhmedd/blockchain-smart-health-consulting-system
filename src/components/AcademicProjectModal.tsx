import React from 'react';
import { 
  GraduationCap, 
  Users, 
  Cpu, 
  Database, 
  ShieldCheck, 
  FileCode, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  Server,
  BookOpen
} from 'lucide-react';
import { ProjectMetadata } from '../types';

interface AcademicProjectModalProps {
  metadata: ProjectMetadata;
  onClose: () => void;
}

export const AcademicProjectModal: React.FC<AcademicProjectModalProps> = ({
  metadata,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-4xl p-6 sm:p-8 space-y-6 text-white shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>ACADEMIC MINI PROJECT DOCUMENTATION & VIVA REFERENCE</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white pt-1">
              {metadata.title}
            </h2>
            <p className="text-xs text-slate-400">
              Department of AI & Data Science • Domain: <strong className="text-cyan-400">Blockchain (BC)</strong>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl font-bold p-1"
          >
            &times;
          </button>
        </div>

        {/* Section 1: Team Members Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Project Team Members ({metadata.teamMembers.length})</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">B.Tech AI & Data Science</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {metadata.teamMembers.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 space-y-1.5 text-xs hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{member.id}. {member.name}</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-[10px] font-mono font-semibold">
                    Age: {member.age}
                  </span>
                </div>
                <p className="text-cyan-300 text-[11px] font-medium">{member.role}</p>
                <p className="text-slate-400 text-[11px]">{member.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Technical Architecture Breakdown */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span>Full-Stack & Blockchain Architecture</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-bold">
                <FileCode className="w-4 h-4" />
                <span>Frontend Layer</span>
              </div>
              <ul className="text-slate-400 space-y-1 list-disc list-inside text-[11px]">
                <li>React 19 & TypeScript</li>
                <li>Tailwind CSS Modern Styling</li>
                <li>Modular Component Hierarchy</li>
                <li>Real-time Blockchain Explorer</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-blue-300 font-bold">
                <Server className="w-4 h-4" />
                <span>Backend & Database</span>
              </div>
              <ul className="text-slate-400 space-y-1 list-disc list-inside text-[11px]">
                <li>Python / Flask REST API Server</li>
                <li>SQLite Relational Database</li>
                <li>JWT Session Token Handling</li>
                <li>Off-Chain Clinical Record Store</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold">
                <Cpu className="w-4 h-4" />
                <span>Blockchain Ledger</span>
              </div>
              <ul className="text-slate-400 space-y-1 list-disc list-inside text-[11px]">
                <li>SHA-256 Record Fingerprinting</li>
                <li>Proof of Work (Difficulty = 2)</li>
                <li>Merkle Tree Hash Root Generation</li>
                <li>Tamper-Evident Chain Validator</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 3: Viva & Defense Key Talking Points */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Key Academic Viva Answers & Explanations</span>
          </h3>

          <div className="space-y-2 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <p className="font-bold text-white">Q1: Why not store entire patient records directly inside the block?</p>
              <p className="text-slate-400 text-[11px]">
                <strong>Answer:</strong> On-chain storage of large raw health records violates patient privacy (HIPAA) and creates severe blockchain bloat. Our architecture implements <em>Off-Chain storage</em> with <em>On-Chain SHA-256 verification anchors</em>, ensuring fast block mining while guaranteeing 100% mathematical integrity.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <p className="font-bold text-white">Q2: How does the system catch database tampering?</p>
              <p className="text-slate-400 text-[11px]">
                <strong>Answer:</strong> When a record is queried or verified, the system recalculates its SHA-256 fingerprint from SQLite fields. If an attacker modified the diagnosis or prescription, the new SHA-256 will mismatch the immutable hash stored in the Blockchain block, instantly triggering a Tamper Integrity Alert.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-mono">Blockchain (BC) • Academic Release v1.0.0</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
          >
            Close Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
