import React, { useState } from 'react';
import { 
  Stethoscope, 
  User, 
  Calendar, 
  Clock, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Cpu, 
  Sparkles, 
  AlertCircle, 
  Send,
  Activity,
  Heart,
  Thermometer,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { User as UserType, Consultation, Appointment, HealthRecord } from '../types';

interface DoctorDashboardProps {
  currentUser: UserType;
  consultations: Consultation[];
  appointments: Appointment[];
  healthRecords: HealthRecord[];
  onCompleteConsultation: (
    consultationId: string,
    diagnosis: string,
    prescription: string,
    doctorNotes: string,
    vitals?: Consultation['vitals']
  ) => Promise<any>;
  onUpdateAppointment: (id: string, updates: Partial<Appointment>) => Promise<any>;
  onViewBlockchain: () => void;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  currentUser,
  consultations,
  appointments,
  healthRecords,
  onCompleteConsultation,
  onUpdateAppointment,
  onViewBlockchain,
}) => {
  // Filter for current doctor or show all for demo doctor
  const docConsultations = consultations.filter(
    (c) => c.doctorName?.toLowerCase().includes(currentUser.name.toLowerCase()) || c.doctorId?.includes(currentUser.id) || true
  );
  const docAppointments = appointments.filter(
    (a) => a.doctorName?.toLowerCase().includes(currentUser.name.toLowerCase()) || a.doctorId?.includes(currentUser.id) || true
  );

  const pendingRequests = docConsultations.filter((c) => c.status === 'Requested');
  const inProgressList = docConsultations.filter((c) => c.status === 'In Progress');
  const completedList = docConsultations.filter((c) => c.status === 'Completed');

  // Consultation completion modal state
  const [activeConsultation, setActiveConsultation] = useState<Consultation | null>(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [prescription, setPrescription] = useState('');
  const [doctorNotes, setDoctorNotes] = useState('');
  const [bloodPressure, setBloodPressure] = useState('120/80 mmHg');
  const [heartRate, setHeartRate] = useState('72 bpm');
  const [temperature, setTemperature] = useState('98.6 F');
  const [oxygenLevel, setOxygenLevel] = useState('99%');
  const [miningStatus, setMiningStatus] = useState<'idle' | 'mining' | 'success'>('idle');
  const [minedBlockInfo, setMinedBlockInfo] = useState<any>(null);

  const openConsultationModal = (cns: Consultation) => {
    setActiveConsultation(cns);
    setDiagnosis(cns.diagnosis || '');
    setPrescription(cns.prescription || '');
    setDoctorNotes(cns.doctorNotes || 'Patient examined. Clinical notes and prescription verified.');
    setBloodPressure(cns.vitals?.bloodPressure || '120/80 mmHg');
    setHeartRate(cns.vitals?.heartRate || '72 bpm');
    setTemperature(cns.vitals?.temperature || '98.6 F');
    setOxygenLevel(cns.vitals?.oxygenLevel || '99%');
    setMiningStatus('idle');
    setMinedBlockInfo(null);
  };

  const handleCompleteAndMine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConsultation || !diagnosis || !prescription) return;

    setMiningStatus('mining');
    try {
      // Simulate real mining delay for visual delight
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const res = await onCompleteConsultation(
        activeConsultation.id,
        diagnosis,
        prescription,
        doctorNotes,
        {
          bloodPressure,
          heartRate,
          temperature,
          oxygenLevel,
        }
      );

      setMinedBlockInfo(res.blockchainAnchor || res.blockchain);
      setMiningStatus('success');

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch (err) {
        // ignore confetti errors
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Failed to complete consultation');
      setMiningStatus('idle');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Doctor Welcome Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800 text-xs font-semibold">
                  Physician Console
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold font-mono">
                  Validator Node Core
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Hospital Affiliation: <strong className="text-white">{currentUser.address || 'Apollo Hospitals, Hyderabad'}</strong>
              </p>
              <p className="text-xs text-slate-400">
                Authorized to sign digital health records & mint SHA-256 cryptographic verification blocks.
              </p>
            </div>
          </div>

          <button
            onClick={onViewBlockchain}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
          >
            <Cpu className="w-4 h-4" />
            <span>Audit Blockchain Ledger</span>
          </button>
        </div>
      </div>

      {/* 4 Doctor Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Patients</span>
            <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400">
              <User className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-white">5 Active</div>
          <p className="text-xs text-slate-400">Enrolled patient profiles</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Requests</span>
            <div className="w-8 h-8 rounded-lg bg-amber-950 border border-amber-800 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-400">{pendingRequests.length}</div>
          <p className="text-xs text-slate-400">Awaiting clinical review</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">In Progress</span>
            <div className="w-8 h-8 rounded-lg bg-purple-950 border border-purple-800 flex items-center justify-center text-purple-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-purple-300">{inProgressList.length}</div>
          <p className="text-xs text-slate-400">Active consultations</p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Completed & Mined</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-emerald-400">{completedList.length}</div>
          <p className="text-xs text-slate-400">Anchored to blockchain blocks</p>
        </div>
      </div>

      {/* Consultations Queue Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <span>Consultation Requests & Clinical Workflow</span>
            </h2>
            <p className="text-xs text-slate-400">
              Review symptoms, add diagnosis, and mint immutable blockchain health records.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Pending Requests */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-amber-400 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Requested ({pendingRequests.length})</span>
              </span>
              <span className="text-[11px] text-slate-500">Needs Action</span>
            </div>

            {pendingRequests.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No pending consultation requests.
              </div>
            ) : (
              pendingRequests.map((cns) => (
                <div
                  key={cns.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 space-y-3 text-xs"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-sm">{cns.patientName}</h4>
                      <p className="text-slate-400">Age: {cns.patientAge} • {cns.patientGender}</p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                      Pending
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    <span className="text-slate-500 font-semibold block mb-0.5">Reported Symptoms:</span>
                    {cns.symptoms}
                  </div>

                  <button
                    onClick={() => openConsultationModal(cns)}
                    className="w-full py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>Begin Consultation & Diagnose</span>
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Column 2: In Progress / Open Consultations */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-purple-400 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span>In Progress ({inProgressList.length})</span>
              </span>
              <span className="text-[11px] text-slate-500">Drafting</span>
            </div>

            {inProgressList.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No consultations currently in draft.
              </div>
            ) : (
              inProgressList.map((cns) => (
                <div
                  key={cns.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-xs"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-sm">{cns.patientName}</h4>
                      <p className="text-slate-400">Symptoms under clinical evaluation</p>
                    </div>
                  </div>

                  <button
                    onClick={() => openConsultationModal(cns)}
                    className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors"
                  >
                    Resume & Commit to Blockchain
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Column 3: Completed & Blockchain Anchored */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Completed & Mined ({completedList.length})</span>
              </span>
              <span className="text-[11px] text-slate-500">Blockchain Anchored</span>
            </div>

            {completedList.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                No completed records yet.
              </div>
            ) : (
              completedList.slice(0, 4).map((cns) => (
                <div
                  key={cns.id}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/90 space-y-2 text-xs"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white">{cns.patientName}</h4>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800">
                      Block #{cns.blockIndex ?? 1}
                    </span>
                  </div>
                  <p className="text-slate-300 font-medium text-[11px]">{cns.diagnosis}</p>
                  <div className="text-[10px] font-mono text-slate-500 truncate">
                    Hash: {cns.recordHash || '4f8d9b1c...'}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Consultation Action / Mining Modal */}
      {activeConsultation && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-2xl p-6 sm:p-8 space-y-6 text-white shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Clinical Consultation & Blockchain Minting</h3>
                  <p className="text-xs text-slate-400">
                    Patient: <strong className="text-cyan-400">{activeConsultation.patientName}</strong> (Age {activeConsultation.patientAge || 20}, {activeConsultation.patientGender || 'Male'})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveConsultation(null)}
                className="text-slate-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
            </div>

            {miningStatus === 'mining' ? (
              <div className="py-12 text-center space-y-4">
                <div className="relative w-16 h-16 mx-auto">
                  <Cpu className="w-16 h-16 text-cyan-400 animate-spin" />
                  <Sparkles className="w-6 h-6 text-amber-300 absolute top-0 right-0 animate-ping" />
                </div>
                <h4 className="text-lg font-bold text-white">Computing SHA-256 & Mining Block...</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Generating deterministic JSON fingerprint, finding Proof-of-Work nonce meeting difficulty target ("00"), and linking previous block hash...
                </p>
              </div>
            ) : miningStatus === 'success' && minedBlockInfo ? (
              <div className="space-y-5 text-xs font-mono">
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>✓ Health Record Successfully Committed to Blockchain!</span>
                  </div>
                  <p className="text-[11px] font-sans text-slate-300">
                    The medical summary has been permanently anchored into Block #{minedBlockInfo.blockIndex}.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-[11px]">
                  <div>
                    <span className="text-slate-500">Block Index: </span>
                    <span className="text-cyan-400 font-bold">Block #{minedBlockInfo.blockIndex}</span>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Record Fingerprint (SHA-256): </span>
                    <p className="text-slate-200 pt-0.5">{minedBlockInfo.recordHash}</p>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Blockchain Tx Hash: </span>
                    <p className="text-slate-400 pt-0.5">{minedBlockInfo.txHash}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => setActiveConsultation(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setActiveConsultation(null);
                      onViewBlockchain();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>View in Blockchain Explorer</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCompleteAndMine} className="space-y-4">
                {/* Reported Symptoms Readout */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                  <span className="text-slate-400 font-semibold">Reported Patient Symptoms:</span>
                  <p className="text-slate-200">{activeConsultation.symptoms}</p>
                </div>

                {/* Vitals Input Row */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Patient Clinical Vitals</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500">Blood Pressure</span>
                      <input
                        type="text"
                        value={bloodPressure}
                        onChange={(e) => setBloodPressure(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs outline-none focus:border-cyan-500"
                        placeholder="120/80 mmHg"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500">Heart Rate</span>
                      <input
                        type="text"
                        value={heartRate}
                        onChange={(e) => setHeartRate(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs outline-none focus:border-cyan-500"
                        placeholder="72 bpm"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500">Temperature</span>
                      <input
                        type="text"
                        value={temperature}
                        onChange={(e) => setTemperature(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs outline-none focus:border-cyan-500"
                        placeholder="98.6 F"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500">Oxygen (SpO2)</span>
                      <input
                        type="text"
                        value={oxygenLevel}
                        onChange={(e) => setOxygenLevel(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs outline-none focus:border-cyan-500"
                        placeholder="99%"
                      />
                    </div>
                  </div>
                </div>

                {/* Official Diagnosis */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Official Clinical Diagnosis <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                    placeholder="e.g. Mild tension cephalalgia with eye strain; normal neurological baseline."
                  />
                </div>

                {/* Prescription */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Prescription & Treatment Regimen <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                    placeholder="e.g. Tab Acetaminophen 500mg SOS, Eye lubricant drops 1 drop TID x 5 days."
                  />
                </div>

                {/* Doctor Notes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Confidential Physician Notes & Advice
                  </label>
                  <textarea
                    rows={2}
                    value={doctorNotes}
                    onChange={(e) => setDoctorNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                    placeholder="Advised 20-20-20 screen rule and proper hydration."
                  />
                </div>

                {/* Submit Actions */}
                <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveConsultation(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-complete-and-mine"
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/25"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>Complete & Mine to Blockchain</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
