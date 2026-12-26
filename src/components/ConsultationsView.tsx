import React, { useState } from 'react';
import { 
  Stethoscope, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  User, 
  Activity, 
  AlertCircle,
  Cpu,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { Consultation, Doctor, User as UserType } from '../types';

interface ConsultationsViewProps {
  currentUser: UserType | null;
  consultations: Consultation[];
  doctors: Doctor[];
  onRequestConsultation: (data: any) => Promise<any>;
  onViewBlockchain: () => void;
}

export const ConsultationsView: React.FC<ConsultationsViewProps> = ({
  currentUser,
  consultations,
  doctors,
  onRequestConsultation,
  onViewBlockchain,
}) => {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || '');
  const [symptoms, setSymptoms] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms) return;

    setSubmitting(true);
    try {
      await onRequestConsultation({
        patientId: currentUser?.id || 'pat-1',
        patientName: currentUser?.name || 'Narendra',
        doctorId: selectedDoctorId,
        symptoms,
      });

      setSuccessMsg('Consultation requested! Assigned doctor will review symptoms.');
      setTimeout(() => {
        setShowRequestModal(false);
        setSuccessMsg('');
        setSymptoms('');
      }, 1200);
    } catch (err: any) {
      alert(err.message || 'Failed to request consultation');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-semibold">
            <Stethoscope className="w-3.5 h-3.5 text-indigo-400" />
            <span>CLINICAL TELE-CONSULTATION PIPELINE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Smart Health Consultations
          </h1>
          <p className="text-sm text-slate-300">
            Submit clinical symptoms, receive verified diagnoses, and monitor SHA-256 block commitments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="btn-request-consult-modal"
            onClick={() => setShowRequestModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Request New Consultation</span>
          </button>
        </div>
      </div>

      {/* Consultations List */}
      <div className="space-y-4">
        {consultations.map((cns) => (
          <div
            key={cns.id}
            id={`consultation-card-${cns.id}`}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-cyan-400 font-bold bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                  {cns.id}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Patient: {cns.patientName} &bull; Doctor: {cns.doctorName}
                  </h3>
                  <p className="text-slate-400 text-[11px]">{cns.doctorSpecialization} • {cns.createdAt}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full font-bold text-[11px] flex items-center gap-1.5 ${
                  cns.status === 'Completed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                  cns.status === 'In Progress' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                  'bg-amber-950 text-amber-300 border border-amber-800'
                }`}>
                  {cns.status === 'Completed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                  {cns.status}
                </span>

                {cns.status === 'Completed' && (
                  <button
                    onClick={onViewBlockchain}
                    className="px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 text-[11px] font-mono flex items-center gap-1"
                  >
                    <Cpu className="w-3 h-3" />
                    <span>Block #{cns.blockIndex ?? 1}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Symptoms and Diagnosis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold text-[11px] uppercase tracking-wider">Reported Symptoms</span>
                <p className="text-slate-200 leading-relaxed">{cns.symptoms}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold text-[11px] uppercase tracking-wider">Official Clinical Diagnosis</span>
                <p className="text-slate-200 leading-relaxed font-medium">
                  {cns.diagnosis || <span className="text-amber-400 italic">Pending doctor examination</span>}
                </p>
              </div>
            </div>

            {/* Prescription and Blockchain Details if completed */}
            {cns.status === 'Completed' && (
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-900/50 space-y-1">
                  <span className="text-cyan-400 font-semibold text-[11px] uppercase tracking-wider">Rx Digital Prescription</span>
                  <p className="text-slate-100">{cns.prescription}</p>
                  {cns.doctorNotes && (
                    <p className="text-slate-400 text-[11px] pt-1"><strong>Doctor Notes:</strong> {cns.doctorNotes}</p>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-slate-400 space-y-1 break-all">
                  <div className="flex justify-between items-center text-slate-500 pb-1 border-b border-slate-800/80">
                    <span className="font-sans font-bold text-cyan-400">CRYPTOGRAPHIC BLOCKCHAIN PROOF</span>
                    <span>PoW Nonce Validated</span>
                  </div>
                  <div>Record Hash (SHA-256): <span className="text-cyan-300">{cns.recordHash}</span></div>
                  <div>Transaction Hash: <span className="text-slate-300">{cns.txHash}</span></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-lg p-6 sm:p-8 space-y-6 text-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-cyan-400" />
                <span>Request Smart Health Consultation</span>
              </h3>
              <button
                onClick={() => setShowRequestModal(false)}
                className="text-slate-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
            </div>

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">Select Consulting Specialist</label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization} ({d.hospital})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">Detailed Clinical Symptoms & Medical History</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your current symptoms, pain levels, duration, and any existing medications or allergies..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-md shadow-cyan-500/20 transition-all"
                >
                  {submitting ? 'Submitting...' : 'Submit Consultation Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
