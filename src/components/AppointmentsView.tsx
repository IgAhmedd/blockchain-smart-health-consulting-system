import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Stethoscope, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Filter, 
  ShieldAlert, 
  Bookmark, 
  Activity, 
  Zap,
  Sparkles,
  Search
} from 'lucide-react';
import { Appointment, Doctor, User as UserType, BookingType, PriorityLevel } from '../types';
import { DailyAppointmentProgress } from './DailyAppointmentProgress';

interface AppointmentsViewProps {
  currentUser: UserType | null;
  appointments: Appointment[];
  doctors: Doctor[];
  onBookAppointment: (data: any) => Promise<any>;
  onUpdateStatus?: (id: string, status: 'Completed' | 'Confirmed' | 'Scheduled' | 'Pending') => void;
}

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  currentUser,
  appointments,
  doctors,
  onBookAppointment,
  onUpdateStatus,
}) => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingType, setBookingType] = useState<BookingType>('Standard');
  const [priority, setPriority] = useState<PriorityLevel>('Normal');
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || '');
  const [date, setDate] = useState('2026-08-28');
  const [time, setTime] = useState('10:00 AM');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '11:30 AM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
  ];

  const handleOpenModalWithType = (type: BookingType) => {
    setBookingType(type);
    if (type === 'Emergency') {
      setPriority('Emergency');
      setDate(new Date().toISOString().split('T')[0]);
      setTime('IMMEDIATE / ASAP');
      setReason('EMERGENCY: Urgent clinical triage required for acute symptoms.');
    } else if (type === 'Pre-booking') {
      setPriority('Normal');
      setDate('2026-09-05'); // Advance date
      setTime('11:30 AM');
      setReason('Advance pre-booking consultation and comprehensive health review.');
    } else {
      setPriority('Normal');
      setDate('2026-08-28');
      setTime('10:00 AM');
      setReason('');
    }
    setShowBookingModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctorId) return;

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      await onBookAppointment({
        patientId: currentUser?.id || 'pat-1',
        patientName: currentUser?.name || 'Narendra',
        patientEmail: currentUser?.email || 'narendra@demo.health',
        doctorId: selectedDoctorId,
        date: bookingType === 'Emergency' ? new Date().toISOString().split('T')[0] : date,
        time: bookingType === 'Emergency' ? 'IMMEDIATE / ASAP' : time,
        bookingType,
        priority,
        reason: reason || (bookingType === 'Emergency' ? 'Urgent emergency consultation.' : 'General medical review.'),
      });

      setSuccessMsg(
        bookingType === 'Emergency'
          ? '🚨 Emergency appointment priority registered! Medical triage alerted.'
          : bookingType === 'Pre-booking'
          ? '📅 Pre-booking confirmed and registered in advance ledger!'
          : 'Appointment booked and confirmed successfully!'
      );

      setTimeout(() => {
        setShowBookingModal(false);
        setSuccessMsg('');
        setReason('');
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to book appointment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Daily Progress & Interactive Graph Component */}
      <DailyAppointmentProgress
        appointments={appointments}
        currentUser={currentUser}
        onBookEmergency={() => handleOpenModalWithType('Emergency')}
        onBookPrebooking={() => handleOpenModalWithType('Pre-booking')}
        onBookStandard={() => handleOpenModalWithType('Standard')}
        onUpdateStatus={onUpdateStatus}
      />

      {/* Comprehensive Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-xl p-6 sm:p-8 space-y-6 text-white shadow-2xl animate-in fade-in zoom-in-95 duration-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl border ${
                  bookingType === 'Emergency'
                    ? 'bg-red-950 text-red-400 border-red-800 animate-pulse'
                    : bookingType === 'Pre-booking'
                    ? 'bg-purple-950 text-purple-400 border-purple-800'
                    : 'bg-cyan-950 text-cyan-400 border-cyan-800'
                }`}>
                  {bookingType === 'Emergency' ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : bookingType === 'Pre-booking' ? (
                    <Bookmark className="w-5 h-5" />
                  ) : (
                    <Calendar className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {bookingType === 'Emergency'
                      ? 'Book Urgent Emergency Appointment'
                      : bookingType === 'Pre-booking'
                      ? 'Advance Pre-Booking Reservation'
                      : 'Book Doctor Consultation'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {bookingType === 'Emergency'
                      ? 'Priority triage routing to on-duty specialist.'
                      : bookingType === 'Pre-booking'
                      ? 'Lock in appointments 7 to 30 days ahead.'
                      : 'Standard hospital consultation slot.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-slate-400 hover:text-white text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800"
              >
                &times;
              </button>
            </div>

            {/* Booking Type Switcher Tabs */}
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => setBookingType('Standard')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  bookingType === 'Standard'
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Standard</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setBookingType('Pre-booking');
                  setDate('2026-09-05');
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  bookingType === 'Pre-booking'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-purple-300'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Pre-Booking</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setBookingType('Emergency');
                  setPriority('Emergency');
                  setDate(new Date().toISOString().split('T')[0]);
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  bookingType === 'Emergency'
                    ? 'bg-red-600 text-white shadow-md animate-pulse'
                    : 'text-slate-400 hover:text-red-400'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Emergency</span>
              </button>
            </div>

            {/* Emergency Banner Alert */}
            {bookingType === 'Emergency' && (
              <div className="p-3.5 rounded-xl bg-red-950/70 border border-red-600 text-red-200 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-red-300">
                  <ShieldAlert className="w-4 h-4 text-red-400 animate-bounce" />
                  <span>EMERGENCY PROTOCOL ACTIVE</span>
                </div>
                <p className="text-[11px] text-red-300/90 leading-relaxed">
                  This appointment will bypass standard queues, notify on-call hospital emergency specialists, and issue immediate priority tokens.
                </p>
              </div>
            )}

            {/* Pre-Booking Info */}
            {bookingType === 'Pre-booking' && (
              <div className="p-3.5 rounded-xl bg-purple-950/50 border border-purple-800 text-purple-200 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-purple-300">
                  <Bookmark className="w-4 h-4 text-purple-400" />
                  <span>ADVANCE PRE-BOOKING SYSTEM</span>
                </div>
                <p className="text-[11px] text-purple-300/90 leading-relaxed">
                  Reserve slots up to 30 days in advance. Automated reminders and clinical test report checklist will be synced to your ABHA profile.
                </p>
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300 flex items-center justify-between">
                  <span>Select Specialist Physician</span>
                  <span className="text-[10px] text-cyan-400 font-normal">Registered Apollo / Care Doctors</span>
                </label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialization} • {d.hospital})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date and Time Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">
                    {bookingType === 'Emergency' ? 'Emergency Date' : 'Consultation Date'}
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">Time Slot</label>
                  {bookingType === 'Emergency' ? (
                    <input
                      type="text"
                      readOnly
                      value="IMMEDIATE / TRIAGE"
                      className="w-full bg-red-950/40 border border-red-800/80 rounded-xl p-3 text-red-300 font-bold text-xs cursor-not-allowed"
                    />
                  ) : (
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Priority Level */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">Priority Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Normal', 'High', 'Emergency'] as PriorityLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setPriority(lvl)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                        priority === lvl
                          ? lvl === 'Emergency'
                            ? 'bg-red-950 border-red-500 text-red-300'
                            : lvl === 'High'
                            ? 'bg-amber-950 border-amber-500 text-amber-300'
                            : 'bg-cyan-950 border-cyan-500 text-cyan-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">
                  {bookingType === 'Emergency' ? 'Emergency Symptoms & Urgency' : 'Reason for Consultation'}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    bookingType === 'Emergency'
                      ? 'Describe severe symptoms (e.g. acute chest pain, trauma, difficulty breathing)...'
                      : 'Describe your symptoms, previous diagnoses, or reasons for this visit...'
                  }
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
                />
              </div>

              {/* Patient Info Verification */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <div>
                  <span>Booking for: </span>
                  <strong className="text-white">{currentUser?.name || 'Narendra'}</strong> ({currentUser?.email || 'narendra@demo.health'})
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 font-mono text-[10px]">
                  ABHA Verified
                </span>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`px-6 py-2.5 rounded-xl font-extrabold shadow-lg transition-all ${
                    bookingType === 'Emergency'
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30'
                      : bookingType === 'Pre-booking'
                      ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-600/30'
                      : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
                  }`}
                >
                  {submitting
                    ? 'Processing...'
                    : bookingType === 'Emergency'
                    ? '🚨 Confirm Emergency Booking'
                    : bookingType === 'Pre-booking'
                    ? '📅 Confirm Pre-Booking'
                    : 'Confirm Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

