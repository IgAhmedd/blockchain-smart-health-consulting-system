import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Calendar, 
  AlertTriangle, 
  Flame, 
  TrendingUp, 
  Activity, 
  ShieldAlert, 
  Bookmark, 
  Stethoscope, 
  Filter, 
  Layers, 
  ChevronRight,
  ArrowUpRight,
  UserCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area, 
  CartesianGrid 
} from 'recharts';
import { Appointment, User } from '../types';

interface DailyAppointmentProgressProps {
  appointments: Appointment[];
  currentUser?: User | null;
  onBookEmergency?: () => void;
  onBookPrebooking?: () => void;
  onBookStandard?: () => void;
  onUpdateStatus?: (id: string, status: 'Completed' | 'Confirmed' | 'Scheduled' | 'Pending') => void;
  showAllPatientsToggle?: boolean;
}

export const DailyAppointmentProgress: React.FC<DailyAppointmentProgressProps> = ({
  appointments,
  currentUser,
  onBookEmergency,
  onBookPrebooking,
  onBookStandard,
  onUpdateStatus,
  showAllPatientsToggle = true,
}) => {
  const [scope, setScope] = useState<'all' | 'mine'>('all');
  const [chartType, setChartType] = useState<'bar' | 'area'>('bar');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  // Filter appointments by user scope
  const filteredAppointments = useMemo(() => {
    if (scope === 'mine' && currentUser) {
      return appointments.filter(
        (a) =>
          a.patientId === currentUser.id ||
          a.patientEmail?.toLowerCase() === currentUser.email?.toLowerCase() ||
          a.patientName?.toLowerCase() === currentUser.name?.toLowerCase() ||
          currentUser.name?.toLowerCase().includes(a.patientName?.toLowerCase() || '')
      );
    }
    return appointments;
  }, [appointments, scope, currentUser]);

  // Aggregate Metrics
  const metrics = useMemo(() => {
    const total = filteredAppointments.length;
    const completed = filteredAppointments.filter((a) => a.status === 'Completed').length;
    const scheduled = filteredAppointments.filter((a) => a.status === 'Confirmed' || a.status === 'Scheduled').length;
    const pending = filteredAppointments.filter((a) => a.status === 'Pending').length;
    const emergency = filteredAppointments.filter(
      (a) => a.bookingType === 'Emergency' || a.priority === 'Emergency'
    ).length;
    const prebooking = filteredAppointments.filter((a) => a.bookingType === 'Pre-booking').length;
    const standard = filteredAppointments.filter(
      (a) => (!a.bookingType || a.bookingType === 'Standard') && a.priority !== 'Emergency'
    ).length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    const activeRate = total > 0 ? Math.round(((completed + scheduled) / total) * 100) : 0;

    return {
      total,
      completed,
      scheduled,
      pending,
      emergency,
      prebooking,
      standard,
      completionRate,
      activeRate,
    };
  }, [filteredAppointments]);

  // Generate Daily Basis Graph Data
  const dailyChartData = useMemo(() => {
    // Map dates
    const dateMap: Record<
      string,
      {
        date: string;
        displayDate: string;
        Completed: number;
        Scheduled: number;
        Pending: number;
        Emergency: number;
        Total: number;
      }
    > = {};

    // Standard date range or from appointments
    const allDates = Array.from(new Set(filteredAppointments.map((a) => a.date))).sort();
    
    // If few dates, ensure a standard 7-day range
    const baseDates = [
      '2026-08-20',
      '2026-08-22',
      '2026-08-23',
      '2026-08-24',
      '2026-08-25',
      '2026-08-26',
      '2026-08-27',
      '2026-08-28',
      '2026-08-29',
    ];

    const uniqueDates = Array.from(new Set([...baseDates, ...allDates])).sort();

    uniqueDates.forEach((d) => {
      // Format display string e.g. "Aug 24"
      const parts = d.split('-');
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthStr = parts[1] ? monthNames[parseInt(parts[1], 10) - 1] || parts[1] : '';
      const displayDate = `${monthStr} ${parts[2] || d}`;

      dateMap[d] = {
        date: d,
        displayDate,
        Completed: 0,
        Scheduled: 0,
        Pending: 0,
        Emergency: 0,
        Total: 0,
      };
    });

    filteredAppointments.forEach((apt) => {
      const d = apt.date;
      if (!dateMap[d]) {
        const parts = d.split('-');
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthStr = parts[1] ? monthNames[parseInt(parts[1], 10) - 1] || parts[1] : '';
        dateMap[d] = {
          date: d,
          displayDate: `${monthStr} ${parts[2] || d}`,
          Completed: 0,
          Scheduled: 0,
          Pending: 0,
          Emergency: 0,
          Total: 0,
        };
      }

      dateMap[d].Total += 1;
      if (apt.status === 'Completed') {
        dateMap[d].Completed += 1;
      } else if (apt.status === 'Confirmed' || apt.status === 'Scheduled') {
        dateMap[d].Scheduled += 1;
      } else if (apt.status === 'Pending') {
        dateMap[d].Pending += 1;
      }

      if (apt.bookingType === 'Emergency' || apt.priority === 'Emergency') {
        dateMap[d].Emergency += 1;
      }
    });

    return Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredAppointments]);

  // Filtered appointments for ledger
  const displayedList = useMemo(() => {
    if (selectedFilter === 'Completed') {
      return filteredAppointments.filter((a) => a.status === 'Completed');
    }
    if (selectedFilter === 'Scheduled') {
      return filteredAppointments.filter((a) => a.status === 'Confirmed' || a.status === 'Scheduled');
    }
    if (selectedFilter === 'Pending') {
      return filteredAppointments.filter((a) => a.status === 'Pending');
    }
    if (selectedFilter === 'Emergency') {
      return filteredAppointments.filter((a) => a.bookingType === 'Emergency' || a.priority === 'Emergency');
    }
    if (selectedFilter === 'Pre-booking') {
      return filteredAppointments.filter((a) => a.bookingType === 'Pre-booking');
    }
    return filteredAppointments;
  }, [filteredAppointments, selectedFilter]);

  return (
    <div className="space-y-6">
      {/* Top Banner with Action Triggers */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>LIVE DAILY CLINICAL PROGRESS & APPOINTMENT DATA</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Daily Progress Ledger & Booking Command Center
            </h2>
            <p className="text-xs text-slate-400">
              Track daily completed visits, active scheduled slots, pending triage, pre-bookings, and emergency allocations.
            </p>
          </div>

          {/* Booking Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {onBookEmergency && (
              <button
                id="btn-quick-emergency"
                type="button"
                onClick={onBookEmergency}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold shadow-lg shadow-red-600/30 transition-all border border-red-500 animate-pulse"
              >
                <ShieldAlert className="w-4 h-4 text-white" />
                <span>Emergency Appointment</span>
              </button>
            )}

            {onBookPrebooking && (
              <button
                id="btn-quick-prebooking"
                type="button"
                onClick={onBookPrebooking}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-purple-300 hover:text-white text-xs font-bold border border-purple-800 shadow-md transition-all"
              >
                <Bookmark className="w-4 h-4 text-purple-400" />
                <span>Advance Pre-Booking</span>
              </button>
            )}

            {onBookStandard && (
              <button
                id="btn-quick-standard"
                type="button"
                onClick={onBookStandard}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold shadow-md shadow-cyan-500/20 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Standard Slot</span>
              </button>
            )}
          </div>
        </div>

        {/* Scope Selector: All vs Mine */}
        {showAllPatientsToggle && currentUser && (
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Data Filter Scope:</span>
              <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all ${
                    scope === 'all'
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Patients & Hospital Ledger ({appointments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setScope('mine')}
                  className={`px-3 py-1 rounded-md font-semibold transition-all ${
                    scope === 'mine'
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {currentUser.name}'s Records ({filteredAppointments.length})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-400">
              <span>Overall Completion Rate:</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                    style={{ width: `${metrics.completionRate}%` }}
                  />
                </div>
                <strong className="text-emerald-400 font-mono font-bold">{metrics.completionRate}%</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5 Distinct Metric Progress Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Card 1: Completed */}
        <div 
          onClick={() => setSelectedFilter(selectedFilter === 'Completed' ? 'all' : 'Completed')}
          className={`cursor-pointer rounded-2xl p-4 space-y-2 border transition-all ${
            selectedFilter === 'Completed'
              ? 'bg-emerald-950/60 border-emerald-500 ring-2 ring-emerald-500/20'
              : 'bg-slate-900 border-slate-800 hover:border-emerald-800/80 hover:bg-slate-900/90'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Completed</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">{metrics.completed}</div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Consultations concluded</span>
            <span className="text-emerald-400 font-bold">{metrics.completionRate}% of total</span>
          </div>
        </div>

        {/* Card 2: Scheduled / Confirmed */}
        <div 
          onClick={() => setSelectedFilter(selectedFilter === 'Scheduled' ? 'all' : 'Scheduled')}
          className={`cursor-pointer rounded-2xl p-4 space-y-2 border transition-all ${
            selectedFilter === 'Scheduled'
              ? 'bg-blue-950/60 border-blue-500 ring-2 ring-blue-500/20'
              : 'bg-slate-900 border-slate-800 hover:border-blue-800/80 hover:bg-slate-900/90'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">Scheduled</span>
            <div className="w-7 h-7 rounded-lg bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">{metrics.scheduled}</div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Confirmed active slots</span>
            <span className="text-blue-400 font-bold">Upcoming</span>
          </div>
        </div>

        {/* Card 3: Pending Triage */}
        <div 
          onClick={() => setSelectedFilter(selectedFilter === 'Pending' ? 'all' : 'Pending')}
          className={`cursor-pointer rounded-2xl p-4 space-y-2 border transition-all ${
            selectedFilter === 'Pending'
              ? 'bg-amber-950/60 border-amber-500 ring-2 ring-amber-500/20'
              : 'bg-slate-900 border-slate-800 hover:border-amber-800/80 hover:bg-slate-900/90'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Pending</span>
            <div className="w-7 h-7 rounded-lg bg-amber-950 border border-amber-800 flex items-center justify-center text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">{metrics.pending}</div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Awaiting doctor approval</span>
            <span className="text-amber-400 font-bold">In review</span>
          </div>
        </div>

        {/* Card 4: Emergency Bookings */}
        <div 
          onClick={() => setSelectedFilter(selectedFilter === 'Emergency' ? 'all' : 'Emergency')}
          className={`cursor-pointer rounded-2xl p-4 space-y-2 border transition-all ${
            selectedFilter === 'Emergency'
              ? 'bg-red-950/60 border-red-500 ring-2 ring-red-500/20'
              : 'bg-slate-900 border-slate-800 hover:border-red-800/80 hover:bg-slate-900/90'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">Emergency</span>
            <div className="w-7 h-7 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">{metrics.emergency}</div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Immediate triage alerts</span>
            <span className="text-red-400 font-bold">Urgent</span>
          </div>
        </div>

        {/* Card 5: Pre-Bookings */}
        <div 
          onClick={() => setSelectedFilter(selectedFilter === 'Pre-booking' ? 'all' : 'Pre-booking')}
          className={`cursor-pointer rounded-2xl p-4 space-y-2 border transition-all ${
            selectedFilter === 'Pre-booking'
              ? 'bg-purple-950/60 border-purple-500 ring-2 ring-purple-500/20'
              : 'bg-slate-900 border-slate-800 hover:border-purple-800/80 hover:bg-slate-900/90'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">Pre-Bookings</span>
            <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-800 flex items-center justify-center text-purple-400">
              <Bookmark className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">{metrics.prebooking}</div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Advance queue reservations</span>
            <span className="text-purple-400 font-bold">Advance</span>
          </div>
        </div>
      </div>

      {/* Daily Basis Interactive Graph */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white">
                Daily Appointments Progression Graph (Completed vs Scheduled vs Pending)
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Daily distribution of medical appointments over the timeline across all hospitals.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setChartType('bar')}
                className={`px-3 py-1 rounded-md font-semibold transition-all ${
                  chartType === 'bar'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Stacked Bar Chart
              </button>
              <button
                type="button"
                onClick={() => setChartType('area')}
                className={`px-3 py-1 rounded-md font-semibold transition-all ${
                  chartType === 'area'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Area Trend Line
              </button>
            </div>
          </div>
        </div>

        {/* Recharts Canvas */}
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={dailyChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="displayDate" 
                  stroke="#64748b" 
                  fontSize={11} 
                  tickLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={11} 
                  allowDecimals={false} 
                  tickLine={false} 
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#090d16',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                  }}
                  cursor={{ fill: 'rgba(51, 65, 85, 0.2)' }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} 
                  iconType="circle"
                />
                <Bar dataKey="Completed" fill="#10b981" name="Completed (Resolved)" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="Scheduled" fill="#38bdf8" name="Scheduled / Confirmed" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="Pending" fill="#f59e0b" name="Pending Triage" radius={[4, 4, 0, 0]} stackId="a" />
              </BarChart>
            ) : (
              <AreaChart data={dailyChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorScheduled" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="displayDate" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#090d16',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} iconType="circle" />
                <Area type="monotone" dataKey="Completed" stroke="#10b981" fillOpacity={1} fill="url(#colorCompleted)" name="Completed" />
                <Area type="monotone" dataKey="Scheduled" stroke="#38bdf8" fillOpacity={1} fill="url(#colorScheduled)" name="Scheduled" />
                <Area type="monotone" dataKey="Pending" stroke="#f59e0b" fillOpacity={1} fill="url(#colorPending)" name="Pending" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Status Legend / Quick Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-400 font-semibold">Filter Appointments Ledger:</span>
            {[
              { id: 'all', label: `All (${filteredAppointments.length})` },
              { id: 'Completed', label: `Completed (${metrics.completed})` },
              { id: 'Scheduled', label: `Scheduled (${metrics.scheduled})` },
              { id: 'Pending', label: `Pending (${metrics.pending})` },
              { id: 'Emergency', label: `Emergency (${metrics.emergency})` },
              { id: 'Pre-booking', label: `Pre-Bookings (${metrics.prebooking})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  selectedFilter === tab.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-slate-500 font-mono text-[11px]">
            Displaying {displayedList.length} filtered items
          </span>
        </div>

        {/* Detailed Appointment Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {displayedList.map((apt) => {
            const isEmergency = apt.bookingType === 'Emergency' || apt.priority === 'Emergency';
            const isPrebooking = apt.bookingType === 'Pre-booking';

            return (
              <div
                key={apt.id}
                className={`rounded-xl p-4 space-y-3 flex flex-col justify-between border transition-all ${
                  isEmergency
                    ? 'bg-gradient-to-b from-red-950/40 via-slate-900 to-slate-950 border-red-800/80 shadow-md shadow-red-950/30'
                    : isPrebooking
                    ? 'bg-slate-950 border-purple-900/60 hover:border-purple-700'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-xs font-bold text-white">{apt.doctorName}</h4>
                        {isEmergency && (
                          <span className="px-1.5 py-0.5 rounded bg-red-950 text-red-400 border border-red-700 text-[9px] font-black uppercase tracking-wider animate-pulse">
                            Emergency
                          </span>
                        )}
                        {isPrebooking && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 text-[9px] font-semibold">
                            Pre-Booking
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-cyan-400">{apt.doctorSpecialization}</p>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        apt.status === 'Completed'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : apt.status === 'Confirmed' || apt.status === 'Scheduled'
                          ? 'bg-blue-950 text-blue-300 border border-blue-800'
                          : apt.status === 'Pending'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800/80 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-1 text-[11px]">
                        <Calendar className="w-3 h-3 text-cyan-400" /> {apt.date}
                      </span>
                      <span className="flex items-center gap-1 text-[11px]">
                        <Clock className="w-3 h-3 text-blue-400" /> {apt.time}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 pt-0.5 flex justify-between">
                      <span>Patient: <strong className="text-slate-200">{apt.patientName}</strong></span>
                      <span className="font-mono text-slate-500">{apt.id}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    <strong className="text-slate-400">Reason: </strong>
                    {apt.reason}
                  </p>

                  {apt.notes && (
                    <div className="text-[10px] p-1.5 rounded bg-slate-900/50 border border-slate-800/60 text-slate-400 font-mono">
                      {apt.notes}
                    </div>
                  )}
                </div>

                {/* Quick Status Management / Action Buttons */}
                {onUpdateStatus && (
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                    {apt.status !== 'Completed' ? (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(apt.id, 'Completed')}
                        className="flex-1 py-1 px-2 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Mark Completed</span>
                      </button>
                    ) : (
                      <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Concluded & Anchored
                      </span>
                    )}

                    {apt.status === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(apt.id, 'Scheduled')}
                        className="py-1 px-2 rounded-lg bg-blue-950/80 hover:bg-blue-900 border border-blue-800 text-blue-300 text-[10px] font-semibold transition-colors"
                      >
                        Confirm Slot
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
