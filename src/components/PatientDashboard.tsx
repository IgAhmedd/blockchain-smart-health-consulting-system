import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  Clock, 
  FileText, 
  ShieldCheck, 
  PlusCircle, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ExternalLink,
  Activity,
  Heart,
  Droplets,
  MapPin,
  Phone,
  Mail,
  RefreshCw,
  Search,
  QrCode,
  Cpu,
  Award,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Info,
  ShieldAlert,
  Bookmark
} from 'lucide-react';
import { User as UserType, Appointment, Consultation, HealthRecord, VerificationResult } from '../types';
import { SEED_PATIENTS } from '../services/api';
import { DailyAppointmentProgress } from './DailyAppointmentProgress';

interface PatientDashboardProps {
  currentUser: UserType;
  appointments: Appointment[];
  consultations: Consultation[];
  healthRecords: HealthRecord[];
  onBookAppointment: () => void;
  onRequestConsultation: () => void;
  onVerifyRecord: (recordId: string) => Promise<VerificationResult | null>;
  onViewBlockchain: () => void;
  onSwitchUser?: (email: string) => void;
  onViewAllPatients?: () => void;
  onUpdateAppointmentStatus?: (id: string, status: 'Completed' | 'Confirmed' | 'Scheduled' | 'Pending') => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  currentUser,
  appointments,
  consultations,
  healthRecords,
  onBookAppointment,
  onRequestConsultation,
  onVerifyRecord,
  onViewBlockchain,
  onSwitchUser,
  onViewAllPatients,
  onUpdateAppointmentStatus,
}) => {
  const [selectedRecordForVerify, setSelectedRecordForVerify] = useState<HealthRecord | null>(null);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [showFullDossier, setShowFullDossier] = useState(true);

  // Match full patient details from SEED_PATIENTS
  const matchedPatient = SEED_PATIENTS.find(
    (p) => 
      p.email.toLowerCase() === currentUser.email.toLowerCase() ||
      p.name.toLowerCase() === currentUser.name.toLowerCase() ||
      currentUser.name.toLowerCase().includes(p.name.toLowerCase())
  ) || SEED_PATIENTS[0];

  // Filter for current patient
  const patientAppointments = appointments.filter(
    (a) => a.patientEmail?.toLowerCase() === currentUser.email.toLowerCase() || a.patientName?.toLowerCase() === currentUser.name.toLowerCase()
  );
  const patientConsultations = consultations.filter(
    (c) => c.patientName?.toLowerCase() === currentUser.name.toLowerCase()
  );
  const patientRecords = healthRecords.filter(
    (r) => r.patientName?.toLowerCase() === currentUser.name.toLowerCase()
  );

  const upcomingAppointment = patientAppointments.find((a) => a.status === 'Confirmed' || a.status === 'Pending');
  const completedConsultations = patientConsultations.filter((c) => c.status === 'Completed').length;
  const verifiedRecordsCount = patientRecords.filter((r) => r.verified).length;

  const handleVerifyClick = async (record: HealthRecord) => {
    setSelectedRecordForVerify(record);
    setVerifying(true);
    try {
      const res = await onVerifyRecord(record.id);
      setVerificationResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Patient Welcome Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-2xl font-bold shadow-lg shadow-cyan-500/20 text-white shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome, {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
                  Patient Portal
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Blockchain ID Verified
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Age: <strong className="text-white">{matchedPatient.age || currentUser.age}</strong> • Gender: <strong className="text-white">{matchedPatient.gender || currentUser.gender}</strong> • Blood Group: <strong className="text-cyan-300">{matchedPatient.bloodGroup || 'O+'}</strong>
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-400 pt-1 flex-wrap">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" /> {currentUser.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" /> {matchedPatient.phone || currentUser.phone || '+91 98765 43210'}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {matchedPatient.address || currentUser.address}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              id="btn-patient-book"
              onClick={onBookAppointment}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>

            <button
              id="btn-patient-consult"
              onClick={onRequestConsultation}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all"
            >
              <PlusCircle className="w-4 h-4 text-cyan-400" />
              <span>Request Consultation</span>
            </button>

            <button
              id="btn-toggle-dossier"
              onClick={() => setShowFullDossier(!showFullDossier)}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800/80 text-cyan-300 text-xs font-semibold transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{showFullDossier ? 'Hide Dossier' : 'View Full Patient Details'}</span>
              {showFullDossier ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Team Members Patient Quick Switcher */}
        {onSwitchUser && (
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Switch Team Member Patient Account:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { name: 'Narendra', email: 'narendra@demo.health', label: '1. Narendra (19)' },
                { name: 'Ahmed', email: 'ahmed@demo.health', label: '2. Ahmed (21)' },
                { name: 'Teja', email: 'teja@demo.health', label: '3. Teja (22)' },
                { name: 'Rahul', email: 'rahul@demo.health', label: '4. Rahul (20)' },
              ].map((p) => {
                const isActive = currentUser.email.toLowerCase().includes(p.name.toLowerCase()) || currentUser.name.toLowerCase().includes(p.name.toLowerCase());
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => onSwitchUser(p.email)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                      isActive
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md shadow-cyan-500/20'
                        : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
              {onViewAllPatients && (
                <button
                  type="button"
                  onClick={onViewAllPatients}
                  className="px-3 py-1 rounded-lg text-xs font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800 hover:bg-cyan-900/60 transition-colors"
                >
                  All Dossiers &rarr;
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Comprehensive Patient Details Dossier */}
      {showFullDossier && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 shadow-xl animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base font-bold text-white">
                Patient Identity, ABHA Card & Clinical Vitals Dossier
              </h2>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono font-semibold">
              Live Verified Record • {matchedPatient.name}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: National Health Authority ABHA ID Card */}
            <div className="rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40 border border-cyan-900/50 p-4 space-y-3.5 shadow-md flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-cyan-900/40 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-xs">
                    ₹
                  </div>
                  <span className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider">
                    ABHA Digital Health ID
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 font-mono">
                  Govt. of India
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider">14-Digit ABHA Number</span>
                  <strong className="text-cyan-300 font-mono text-sm tracking-wide">{matchedPatient.abhaNumber}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider">ABHA PHR Address</span>
                  <span className="text-emerald-400 font-mono font-medium">{matchedPatient.abhaAddress}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Date of Birth</span>
                    <span className="text-white font-medium">{matchedPatient.dateOfBirth}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Blood Group</span>
                    <span className="text-red-400 font-bold">{matchedPatient.bloodGroup}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-cyan-900/40 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">NFC Smart Health Chip</span>
                <div className="flex items-center gap-1 text-[10px] text-cyan-400 bg-cyan-950 px-2 py-1 rounded border border-cyan-800">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>NFC QR Active</span>
                </div>
              </div>
            </div>

            {/* Card 2: Baseline Clinical Vitals */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3.5 shadow-md flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                    Baseline Clinical Vitals
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  Normal Range
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Blood Pressure</span>
                  <strong className="text-emerald-400 text-xs font-mono">{matchedPatient.baselineVitals?.bloodPressure || '118/76 mmHg'}</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Resting Heart Rate</span>
                  <strong className="text-pink-400 text-xs font-mono">{matchedPatient.baselineVitals?.heartRate || '72 bpm'}</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Blood Oxygen (SpO2)</span>
                  <strong className="text-cyan-400 text-xs font-mono">{matchedPatient.baselineVitals?.oxygenLevel || '99%'}</strong>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Body Temp & BMI</span>
                  <strong className="text-amber-400 text-xs font-mono">{matchedPatient.baselineVitals?.temperature || '98.6 F'} • {matchedPatient.baselineVitals?.bmi || '22.0'}</strong>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800 flex items-center justify-between">
                <span>Height: <strong className="text-slate-200">{matchedPatient.baselineVitals?.heightCm} cm</strong></span>
                <span>Weight: <strong className="text-slate-200">{matchedPatient.baselineVitals?.weightKg} kg</strong></span>
                <span>Last Exam: <strong className="text-slate-200">{matchedPatient.lastCheckupDate}</strong></span>
              </div>
            </div>

            {/* Card 3: Blockchain Cryptographic Wallet & Emergency */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3.5 shadow-md flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wider">
                    Blockchain Security
                  </span>
                </div>
                <span className="text-[10px] text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800 font-mono">
                  SHA-256
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-mono">Ethereum / Polygon Wallet:</span>
                  <p className="font-mono text-purple-300 text-[10px] break-all select-all bg-slate-900 p-1.5 rounded border border-slate-800">
                    {matchedPatient.blockchainWallet}
                  </p>
                </div>
                <div className="text-[11px]">
                  <span className="text-slate-400">Known Allergies: </span>
                  <strong className="text-amber-300">{matchedPatient.allergies || 'None'}</strong>
                </div>
                <div className="text-[11px]">
                  <span className="text-slate-400">Emergency Contact: </span>
                  <strong className="text-white">{matchedPatient.emergencyContactName} ({matchedPatient.emergencyRelation})</strong>
                  <span className="text-slate-400 text-[10px] block">{matchedPatient.emergencyContact}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[10px] text-cyan-300 truncate">
                Hospital: <span className="text-slate-300">{matchedPatient.primaryHospital}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Daily Progress & Interactive Recharts Graph */}
      <DailyAppointmentProgress
        appointments={appointments}
        currentUser={currentUser}
        onBookEmergency={onBookAppointment}
        onBookPrebooking={onBookAppointment}
        onBookStandard={onBookAppointment}
        onUpdateStatus={onUpdateAppointmentStatus}
        showAllPatientsToggle={true}
      />

      {/* Main Content Split: Appointments & Health Records */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Health Records with Blockchain Verification */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <span>My Digital Health Records</span>
              </h2>
              <p className="text-xs text-slate-400">
                Medical summaries with cryptographic proof on the blockchain ledger
              </p>
            </div>
            <button
              onClick={onViewBlockchain}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
            >
              <span>View Full Ledger</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {patientRecords.length === 0 ? (
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-8 text-center space-y-3">
              <FileText className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No medical records generated yet</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Once a doctor completes a consultation for you, an immutable SHA-256 health record will be minted to the blockchain.
              </p>
              <button
                onClick={onRequestConsultation}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
              >
                Request First Consultation
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {patientRecords.map((record) => (
                <div
                  key={record.id}
                  className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">{record.diagnosis}</h3>
                        {record.verified && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-semibold flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> Blockchain Anchored
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-cyan-400 pt-0.5">{record.doctorName} • {record.doctorSpecialization}</p>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{record.date}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                    {record.summary}
                  </p>

                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/60 font-mono text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Block #{record.blockIndex}</span>
                      <span>Nonce: {record.blockIndex * 42}</span>
                    </div>
                    <div className="text-slate-400 text-[10px] break-all">
                      <span className="text-slate-500">Record Hash (SHA-256): </span>
                      <span className="text-cyan-300">{record.verificationHash}</span>
                    </div>
                    <div className="text-slate-400 text-[10px] break-all">
                      <span className="text-slate-500">Tx Hash: </span>
                      <span className="text-slate-300">{record.txHash}</span>
                    </div>
                  </div>

                  {/* Action row */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      id={`btn-verify-${record.id}`}
                      onClick={() => handleVerifyClick(record)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-semibold transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify Authenticity on Chain</span>
                    </button>
                    <span className="text-[11px] text-slate-500">Status: {record.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Appointments & Activity Timeline */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>Appointments Schedule</span>
            </h2>
            <button
              onClick={onBookAppointment}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              + Book New
            </button>
          </div>

          <div className="space-y-3">
            {patientAppointments.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
                No appointment history found.
              </div>
            ) : (
              patientAppointments.map((apt) => {
                const isEmergency = apt.bookingType === 'Emergency' || apt.priority === 'Emergency';
                const isPrebooking = apt.bookingType === 'Pre-booking';

                return (
                  <div
                    key={apt.id}
                    className={`rounded-xl border p-4 space-y-2.5 text-xs ${
                      isEmergency
                        ? 'bg-red-950/20 border-red-800/80'
                        : isPrebooking
                        ? 'bg-purple-950/20 border-purple-800/60'
                        : 'bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="font-bold text-white text-sm">{apt.doctorName}</h4>
                          {isEmergency && (
                            <span className="px-1.5 py-0.5 rounded bg-red-950 text-red-400 border border-red-700 text-[9px] font-black uppercase tracking-wider">
                              Emergency
                            </span>
                          )}
                          {isPrebooking && (
                            <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[9px] font-semibold">
                              Pre-Booking
                            </span>
                          )}
                        </div>
                        <p className="text-slate-400">{apt.doctorSpecialization}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] ${
                        apt.status === 'Confirmed' || apt.status === 'Scheduled' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                        apt.status === 'Completed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                        apt.status === 'Pending' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {apt.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-slate-300 font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {apt.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" /> {apt.time}
                      </span>
                    </div>

                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      <strong>Reason:</strong> {apt.reason}
                    </p>
                  </div>
                );
              })
            )}
          </div>

          {/* Academic Demo Card */}
          <div className="rounded-2xl bg-gradient-to-b from-cyan-950/40 to-slate-900 border border-cyan-800/40 p-5 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-cyan-300 font-bold">
              <Activity className="w-4 h-4" />
              <span>Blockchain Verification Engine</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              When doctors issue prescriptions or diagnosis notes, this platform converts the JSON payload into an immutable 256-bit SHA-256 fingerprint, anchoring it permanently into a mined block.
            </p>
            <button
              onClick={onViewBlockchain}
              className="w-full py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold border border-cyan-500/40 transition-colors"
            >
              Open Blockchain Ledger Explorer
            </button>
          </div>
        </div>
      </div>

      {/* Verification Certificate Modal */}
      {selectedRecordForVerify && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-lg p-6 space-y-5 text-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <ShieldCheck className="w-5 h-5" />
                <span>Cryptographic Verification Certificate</span>
              </div>
              <button
                onClick={() => {
                  setSelectedRecordForVerify(null);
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
                <p className="text-sm font-semibold text-slate-200">Recalculating SHA-256 & querying Blockchain Ledger...</p>
                <p className="text-xs text-slate-400">Verifying Merkle proof and block header consistency</p>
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
                        ? '✓ Blockchain Verified Authenticity'
                        : '⚠ Cryptographic Integrity Failure'}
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
                    <span className="text-slate-500">Mined in Block: </span>
                    <span className="text-cyan-300 font-bold">Block #{verificationResult.blockIndex}</span>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Database Record Computed SHA-256:</span>
                    <p className="text-slate-200 pt-0.5">{verificationResult.computedHash}</p>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Immutable Blockchain Stored Hash:</span>
                    <p className="text-cyan-300 pt-0.5">{verificationResult.storedBlockchainHash}</p>
                  </div>
                  <div className="break-all">
                    <span className="text-slate-500">Transaction ID:</span>
                    <p className="text-slate-400 pt-0.5">{verificationResult.txHash}</p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      setSelectedRecordForVerify(null);
                      setVerificationResult(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
                  >
                    Close Certificate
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
