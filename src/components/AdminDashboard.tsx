import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  Calendar, 
  FileText, 
  Cpu, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  Activity,
  Layers,
  Database,
  Lock
} from 'lucide-react';
import { User, Doctor, Patient, Appointment, Consultation, HealthRecord, BlockchainValidation } from '../types';

interface AdminDashboardProps {
  users: User[];
  doctors: Doctor[];
  patients: Patient[];
  appointments: Appointment[];
  consultations: Consultation[];
  healthRecords: HealthRecord[];
  blockchainValidation: BlockchainValidation | null;
  onValidateBlockchain: () => void;
  onRestoreBlockchain: () => void;
  onViewBlockchain: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  users,
  doctors,
  patients,
  appointments,
  consultations,
  healthRecords,
  blockchainValidation,
  onValidateBlockchain,
  onRestoreBlockchain,
  onViewBlockchain,
}) => {
  const [restoring, setRestoring] = useState(false);

  const handleRestore = async () => {
    setRestoring(true);
    try {
      await onRestoreBlockchain();
      onValidateBlockchain();
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Admin Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-cyan-500/20">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  System Administration Console
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
                  Root Admin
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-semibold">
                  Node Consensus Monitor
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Centralized Governance, User Access Control, and Decentralized Blockchain Ledger Health.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={onValidateBlockchain}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all"
            >
              <RefreshCw className="w-4 h-4 text-cyan-400" />
              <span>Verify Chain Integrity</span>
            </button>
            <button
              onClick={handleRestore}
              disabled={restoring}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md shadow-emerald-600/20"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Restore Cryptographic State</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Total Users</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-black text-white">{users.length}</div>
          <p className="text-xs text-slate-400">{patients.length} Patients • {doctors.length} Doctors</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Appointments</span>
            <Calendar className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-cyan-400">{appointments.length}</div>
          <p className="text-xs text-slate-400">Scheduled clinical bookings</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Consultations</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-black text-purple-400">{consultations.length}</div>
          <p className="text-xs text-slate-400">Clinical sessions logged</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase">Blockchain Blocks</span>
            <Cpu className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">
            {blockchainValidation?.totalBlocks || healthRecords.length + 1}
          </div>
          <p className="text-xs text-slate-400">PoW Blocks in chain</p>
        </div>
      </div>

      {/* Blockchain Health Status Banner */}
      <div className={`p-6 rounded-2xl border ${
        blockchainValidation?.isValid !== false
          ? 'bg-emerald-950/30 border-emerald-800/60'
          : 'bg-red-950/30 border-red-800/60'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {blockchainValidation?.isValid !== false ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-400 shrink-0" />
            )}
            <div>
              <h3 className="text-base font-bold text-white">
                {blockchainValidation?.isValid !== false
                  ? 'Blockchain Consensus Status: 100% Cryptographically Sound'
                  : 'Blockchain Consensus Status: Integrity Breach Detected!'}
              </h3>
              <p className="text-xs text-slate-300 pt-0.5">
                {blockchainValidation?.isValid !== false
                  ? `All ${blockchainValidation?.totalBlocks || 4} blocks validated. Previous hash references match and SHA-256 digests satisfy difficulty target.`
                  : blockchainValidation?.error || 'Hash linkage mismatch detected during validation.'}
              </p>
            </div>
          </div>

          <button
            onClick={onViewBlockchain}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-slate-700 text-xs font-bold shrink-0"
          >
            Open Blockchain Explorer &rarr;
          </button>
        </div>
      </div>

      {/* User Directory Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>Registered Platform Users (Patients & Doctors)</span>
          </h2>
          <span className="text-xs text-slate-500">Including 5 Demo Academic Team Profiles</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="p-3">User ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Age / Gender</th>
                <th className="p-3">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-mono text-[11px] text-cyan-400">{u.id}</td>
                  <td className="p-3 font-bold text-white">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      u.role === 'PATIENT' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                      u.role === 'DOCTOR' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                      'bg-cyan-950 text-cyan-300 border border-cyan-800'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3">{u.age} / {u.gender}</td>
                  <td className="p-3 text-slate-400 truncate max-w-xs">{u.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
