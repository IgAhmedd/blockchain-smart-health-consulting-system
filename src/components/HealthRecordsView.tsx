import React, { useState } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Cpu, 
  ExternalLink,
  Lock,
  RefreshCw,
  Clock,
  Printer
} from 'lucide-react';
import { HealthRecord, VerificationResult } from '../types';

interface HealthRecordsViewProps {
  healthRecords: HealthRecord[];
  onVerifyRecord: (recordId: string) => Promise<VerificationResult | null>;
  onViewBlockchain: () => void;
}

export const HealthRecordsView: React.FC<HealthRecordsViewProps> = ({
  healthRecords,
  onVerifyRecord,
  onViewBlockchain,
}) => {
  const [search, setSearch] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [verifying, setVerifying] = useState(false);

  const filteredRecords = healthRecords.filter(
    (r) =>
      r.patientName.toLowerCase().includes(search.toLowerCase()) ||
      r.doctorName.toLowerCase().includes(search.toLowerCase()) ||
      r.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleVerify = async (record: HealthRecord) => {
    setSelectedRecord(record);
    setVerifying(true);
    try {
      const res = await onVerifyRecord(record.id);
      setVerificationResult(res);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-semibold">
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>ELECTRONIC HEALTH RECORD (EHR) REPOSITORY</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Digital Health Records & Blockchain Proofs
          </h1>
          <p className="text-sm text-slate-300">
            Cryptographically anchored medical dossiers, diagnoses, and digital prescriptions.
          </p>
        </div>

        <button
          onClick={onViewBlockchain}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20 shrink-0"
        >
          <Cpu className="w-4 h-4" />
          <span>Audit Ledger</span>
        </button>
      </div>

      {/* Search toolbar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          placeholder="Filter records by patient, doctor, record ID, or diagnosis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 outline-none focus:border-cyan-500"
        />
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecords.map((record) => (
          <div
            key={record.id}
            id={`ehr-record-${record.id}`}
            className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 space-y-4 transition-all text-xs flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Record Top Row */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                      {record.id}
                    </span>
                    <span className="text-slate-400 text-[11px]">{record.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white pt-1">
                    Patient: {record.patientName}
                  </h3>
                  <p className="text-slate-400 text-[11px]">
                    Consulted with {record.doctorName} ({record.doctorSpecialization})
                  </p>
                </div>

                <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] flex items-center gap-1 shrink-0 ${
                  record.verified && !record.tampered
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-red-950 text-red-300 border border-red-800'
                }`}>
                  {record.verified && !record.tampered ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" />
                      Blockchain Verified
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3" />
                      Integrity Warning
                    </>
                  )}
                </span>
              </div>

              {/* Diagnosis Readout */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold text-[10px] uppercase">Clinical Diagnosis:</span>
                <p className="text-slate-200 font-medium">{record.diagnosis}</p>
              </div>

              {/* Prescription Readout */}
              <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-900/40 space-y-1">
                <span className="text-cyan-400 font-semibold text-[10px] uppercase">Prescription:</span>
                <p className="text-slate-300">{record.prescription}</p>
              </div>

              {/* Blockchain Fingerprint */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-slate-400 space-y-1 break-all">
                <div className="flex justify-between text-slate-500">
                  <span>ANCHOR TARGET</span>
                  <span className="text-cyan-400 font-bold">BLOCK #{record.blockIndex}</span>
                </div>
                <div>Hash: <span className="text-cyan-300">{record.verificationHash}</span></div>
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => handleVerify(record)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-semibold text-xs transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify SHA-256 Authenticity</span>
              </button>

              <button
                onClick={onViewBlockchain}
                className="text-slate-400 hover:text-cyan-300 text-[11px] flex items-center gap-1"
              >
                <span>Ledger Proof</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Verification Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-lg p-6 space-y-5 text-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <ShieldCheck className="w-5 h-5" />
                <span>Cryptographic Proof Certificate</span>
              </div>
              <button
                onClick={() => {
                  setSelectedRecord(null);
                  setVerificationResult(null);
                }}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                &times;
              </button>
            </div>

            {verifying ? (
              <div className="py-8 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-slate-200">Recomputing SHA-256 Digest...</p>
              </div>
            ) : verificationResult ? (
              <div className="space-y-4 text-xs font-mono">
                <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                  verificationResult.verified && !verificationResult.tamperDetected
                    ? 'bg-emerald-950/50 border-emerald-800 text-emerald-300'
                    : 'bg-red-950/50 border-red-800 text-red-300'
                }`}>
                  {verificationResult.verified && !verificationResult.tamperDetected ? (
                    <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-6 h-6 shrink-0 text-red-400" />
                  )}
                  <div>
                    <div className="font-bold text-sm">
                      {verificationResult.verified && !verificationResult.tamperDetected
                        ? '✓ Verified & Untampered'
                        : '⚠ Integrity Failure Detected!'}
                    </div>
                    <div className="text-[11px] font-sans text-slate-300 pt-0.5">
                      {verificationResult.details}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px]">
                  <div>
                    <span className="text-slate-500">Record ID: </span>
                    <span className="text-white">{verificationResult.recordId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Block Anchor: </span>
                    <span className="text-cyan-300 font-bold">Block #{verificationResult.blockIndex}</span>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Computed Hash:</span>
                    <p className="text-slate-200 pt-0.5">{verificationResult.computedHash}</p>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Ledger Hash:</span>
                    <p className="text-cyan-300 pt-0.5">{verificationResult.storedBlockchainHash}</p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      setSelectedRecord(null);
                      setVerificationResult(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
