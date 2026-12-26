import React, { useState } from 'react';
import { 
  User, 
  ShieldCheck, 
  Heart, 
  Activity, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  QrCode, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Cpu, 
  Building2, 
  ArrowRight, 
  Lock, 
  Stethoscope,
  Sparkles,
  Award,
  Key
} from 'lucide-react';
import { Patient, HealthRecord, Appointment, Consultation } from '../types';

interface PatientLoginPortalProps {
  patients: Patient[];
  currentUserId?: string;
  onLoginAsPatient: (patient: Patient) => void;
  onNavigateToDashboard: () => void;
  onBookAppointmentForPatient: (patient: Patient) => void;
  healthRecords?: HealthRecord[];
  appointments?: Appointment[];
  consultations?: Consultation[];
}

export const PatientLoginPortal: React.FC<PatientLoginPortalProps> = ({
  patients,
  currentUserId,
  onLoginAsPatient,
  onNavigateToDashboard,
  onBookAppointmentForPatient,
  healthRecords = [],
  appointments = [],
  consultations = [],
}) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    currentUserId || (patients[0]?.id ?? 'pat-1')
  );

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const isCurrentActiveSession = currentUserId === activePatient?.id;

  const patientRecords = healthRecords.filter(
    (r) => r.patientId === activePatient?.id || r.patientName.toLowerCase() === activePatient?.name.toLowerCase()
  );
  const patientAppointments = appointments.filter(
    (a) => a.patientId === activePatient?.id || a.patientName.toLowerCase() === activePatient?.name.toLowerCase()
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>ABDM & AYUSHMAN BHARAT COMPLIANT PATIENT PORTALS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Patient Login & Medical Profile Hub
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Login as any academic project team patient (<span className="text-cyan-300 font-semibold">1. Narendra, 2. Ahmed, 3. Teja, 4. Rahul</span>) to inspect their complete clinical profile, ABHA digital health IDs, vitals, chronic allergies, and cryptographic blockchain health records.
            </p>
          </div>

          {/* Active Session Status Badge */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center font-bold text-white text-lg shadow-md">
              {activePatient?.name?.charAt(0)}
            </div>
            <div>
              <div className="text-xs text-slate-400">Current Portal Viewer:</div>
              <div className="text-base font-bold text-white flex items-center gap-1.5">
                <span>{activePatient?.name}</span>
                {isCurrentActiveSession && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                    Active Session
                  </span>
                )}
              </div>
              <div className="text-xs text-cyan-400 font-mono">{activePatient?.abhaAddress}</div>
            </div>
          </div>
        </div>

        {/* Patient Selection Tabs */}
        <div className="mt-8 pt-4 border-t border-slate-800/80">
          <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-3">
            Select Patient to View Details & Login:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {patients.map((pat, idx) => {
              const isSelected = pat.id === selectedPatientId;
              const isLive = pat.id === currentUserId;

              return (
                <button
                  key={pat.id}
                  id={`btn-select-patient-${pat.id}`}
                  onClick={() => setSelectedPatientId(pat.id)}
                  className={`p-3.5 rounded-xl text-left border transition-all flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'bg-cyan-950/70 border-cyan-400 ring-2 ring-cyan-500/20 shadow-lg shadow-cyan-950/50'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 font-mono">
                      0{idx + 1}. {pat.name}
                    </span>
                    {isLive && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Logged in session" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-white font-medium">Age {pat.age} • {pat.gender}</div>
                    <div className="text-[11px] text-slate-400 truncate">{pat.academicRole}</div>
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50 truncate">
                    {pat.bloodGroup} • {pat.city}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Patient Detail Showcase */}
      {activePatient && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Official ABHA Card & Blockchain Wallet */}
          <div className="space-y-6">
            {/* Official Ayushman Bharat ABHA Card */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 border border-cyan-800/60 p-6 text-white shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-black text-xs text-white">
                    ABHA
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white tracking-wider">NATIONAL HEALTH AUTHORITY</h3>
                    <p className="text-[10px] text-orange-400 font-semibold">Ayushman Bharat Digital Mission (ABDM)</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                  VERIFIED
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-slate-800 border-2 border-cyan-500 flex items-center justify-center text-3xl font-black text-cyan-300 shadow-inner shrink-0">
                  {activePatient.name.charAt(0)}
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-lg font-black text-white truncate">{activePatient.name}</div>
                  <div className="text-xs text-slate-300">DOB: {activePatient.dateOfBirth} ({activePatient.age} Yrs)</div>
                  <div className="text-xs text-slate-400 font-medium">Gender: {activePatient.gender}</div>
                </div>
              </div>

              {/* ABHA Number and Address */}
              <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ABHA Health Number</span>
                  <strong className="text-cyan-300 text-sm">{activePatient.abhaNumber}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ABHA Address (PHR)</span>
                  <strong className="text-emerald-400 text-xs">{activePatient.abhaAddress}</strong>
                </div>
              </div>

              {/* QR Code and Chip Simulator */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-8 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <div className="w-6 h-5 rounded bg-amber-400/30 border border-amber-400/60" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">NFC Smart Health</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800">
                  <QrCode className="w-4 h-4" />
                  <span className="font-mono text-[10px]">SCAN QR CODE</span>
                </div>
              </div>
            </div>

            {/* Blockchain Wallet & Key Credential Card */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3 text-white">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Blockchain Cryptographic Identity</span>
              </h4>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono">Patient Ethereum / Polygon Wallet:</span>
                  <p className="font-mono text-purple-300 text-[11px] break-all select-all">
                    {activePatient.blockchainWallet}
                  </p>
                </div>
                <div className="pt-1 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Consensus Mining Role:</span>
                  <span className="text-emerald-400 font-semibold">Patient Zero-Knowledge Keyholder</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Primary Hospital:</span>
                  <span className="text-cyan-300 font-medium truncate max-w-[160px]">{activePatient.primaryHospital}</span>
                </div>
              </div>

              {/* Login Button */}
              <button
                id="btn-login-selected-patient"
                onClick={() => {
                  onLoginAsPatient(activePatient);
                  onNavigateToDashboard();
                }}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Key className="w-4 h-4" />
                <span>Log In As {activePatient.name} & Open Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Column 2: Clinical Metrics, Vitals, Conditions & Allergies */}
          <div className="space-y-6">
            {/* Live Baseline Vitals */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-white">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Clinical Baseline Vitals</span>
                </h3>
                <span className="text-[11px] text-slate-400">Last checked: {activePatient.lastCheckupDate}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Blood Pressure</span>
                  <div className="text-base font-bold text-cyan-300">{activePatient.baselineVitals?.bloodPressure}</div>
                  <span className="text-[10px] text-emerald-400 font-medium">Optimal Range</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Heart Rate</span>
                  <div className="text-base font-bold text-red-300">{activePatient.baselineVitals?.heartRate}</div>
                  <span className="text-[10px] text-emerald-400 font-medium">Normal Resting</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Oxygen Level (SpO2)</span>
                  <div className="text-base font-bold text-emerald-300">{activePatient.baselineVitals?.oxygenLevel}</div>
                  <span className="text-[10px] text-emerald-400 font-medium">Excellent</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Body Temp</span>
                  <div className="text-base font-bold text-amber-300">{activePatient.baselineVitals?.temperature}</div>
                  <span className="text-[10px] text-slate-400 font-medium">Afebrile</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] block">Height</span>
                  <strong className="text-white">{activePatient.baselineVitals?.heightCm} cm</strong>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Weight</span>
                  <strong className="text-white">{activePatient.baselineVitals?.weightKg} kg</strong>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">BMI Index</span>
                  <strong className="text-cyan-300">{activePatient.baselineVitals?.bmi}</strong>
                </div>
              </div>
            </div>

            {/* Medical Flags: Allergies, Blood Group, Insurance */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-white">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                <span>Medical Alerts & Health Insurance</span>
              </h3>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-red-950/30 border border-red-800/60 flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-red-300 font-semibold text-[11px] uppercase">Known Drug / Food Allergies</span>
                    <p className="text-red-200 font-medium">{activePatient.allergies}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-slate-400 font-semibold text-[11px] uppercase">Chronic Condition / Status</span>
                    <p className="text-slate-200">{activePatient.chronicConditions}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-slate-400 font-semibold text-[11px] uppercase">Insurance Coverage</span>
                    <p className="text-amber-200 font-medium">{activePatient.insuranceStatus}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Contact, Emergency Info & Appointment History */}
          <div className="space-y-6">
            {/* Demographics & Emergency Contact */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-white">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Contact & Emergency Kin</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Phone: {activePatient.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Email: {activePatient.email}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Address: {activePatient.address}, PIN: {activePatient.pincode}</span>
                  </div>
                </div>

                {/* Emergency Kin Card */}
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-800/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                      Designated Emergency Kin
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-900/60 text-amber-200">
                      {activePatient.emergencyRelation}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">{activePatient.emergencyContactName}</div>
                  <div className="text-xs text-amber-300 flex items-center gap-1 font-mono">
                    <Phone className="w-3 h-3" /> {activePatient.emergencyContact}
                  </div>
                </div>
              </div>
            </div>

            {/* Patient's Anchored Records & Action */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-white">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Blockchain Records ({patientRecords.length})</span>
                </h3>
              </div>

              {patientRecords.length > 0 ? (
                <div className="space-y-2">
                  {patientRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-cyan-300">{rec.diagnosis}</span>
                        <span className="font-mono text-[10px] text-emerald-400">Block #{rec.blockIndex}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{rec.treatmentSummary}</p>
                      <div className="text-[10px] text-slate-500 font-mono truncate">
                        Hash: {rec.verificationHash}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No blockchain records anchored yet.</p>
              )}

              <div className="pt-2">
                <button
                  id={`btn-book-for-${activePatient.id}`}
                  onClick={() => onBookAppointmentForPatient(activePatient)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-xs border border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Schedule Doctor Appointment for {activePatient.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
