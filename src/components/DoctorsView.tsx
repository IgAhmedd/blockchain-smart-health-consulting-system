import React, { useState } from 'react';
import { 
  Stethoscope, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Search, 
  Activity, 
  Heart, 
  Sparkles, 
  CheckCircle2,
  Building2,
  Award
} from 'lucide-react';
import { Doctor } from '../types';

interface DoctorsViewProps {
  doctors: Doctor[];
  onBookWithDoctor: (doctor: Doctor) => void;
  onRequestConsultationWithDoctor: (doctor: Doctor) => void;
}

export const DoctorsView: React.FC<DoctorsViewProps> = ({
  doctors,
  onBookWithDoctor,
  onRequestConsultationWithDoctor,
}) => {
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const specializations = ['All', 'Cardiology', 'Neurology', 'General Physician', 'Dermatology'];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSpec = selectedSpecialization === 'All' || doc.specialization.toLowerCase() === selectedSpecialization.toLowerCase();
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpec && matchesSearch;
  });

  // Helper to extract clean initials (e.g. "Dr. Priya Sharma" -> "PS")
  const getInitials = (name: string) => {
    const clean = name.replace(/^Dr\.\s*/i, '').trim();
    const parts = clean.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

  // Helper for specialty styling badge
  const getSpecialtyBadge = (specialization: string) => {
    const spec = specialization.toLowerCase();
    if (spec.includes('cardio')) {
      return {
        icon: Heart,
        bgGradient: 'from-rose-500/20 to-red-500/10',
        borderColor: 'border-rose-500/40',
        textColor: 'text-rose-400',
        badgeBg: 'bg-rose-950/60 text-rose-300 border-rose-800/60',
        tag: 'CARDIOLOGY',
      };
    } else if (spec.includes('neuro')) {
      return {
        icon: Activity,
        bgGradient: 'from-indigo-500/20 to-purple-500/10',
        borderColor: 'border-indigo-500/40',
        textColor: 'text-indigo-400',
        badgeBg: 'bg-indigo-950/60 text-indigo-300 border-indigo-800/60',
        tag: 'NEUROLOGY',
      };
    } else if (spec.includes('derma')) {
      return {
        icon: Sparkles,
        bgGradient: 'from-amber-500/20 to-emerald-500/10',
        borderColor: 'border-amber-500/40',
        textColor: 'text-amber-400',
        badgeBg: 'bg-amber-950/60 text-amber-300 border-amber-800/60',
        tag: 'DERMATOLOGY',
      };
    }
    return {
      icon: Stethoscope,
      bgGradient: 'from-cyan-500/20 to-teal-500/10',
      borderColor: 'border-cyan-500/40',
      textColor: 'text-cyan-400',
      badgeBg: 'bg-cyan-950/60 text-cyan-300 border-cyan-800/60',
      tag: 'INTERNAL MEDICINE',
    };
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>MCI / STATE MEDICAL COUNCIL VERIFIED CONSULTANTS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Consult Specialized Doctors & Surgeons
          </h1>
          <p className="text-sm text-slate-300">
            Consult accredited hospital specialists authorized to issue digitally signed, blockchain-anchored medical prescriptions and diagnostic summaries.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by specialist name, hospital, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {specializations.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialization(spec)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedSpecialization === spec
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                    : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDoctors.map((doc) => {
          const specialty = getSpecialtyBadge(doc.specialization);
          const SpecialtyIcon = specialty.icon;
          const initials = getInitials(doc.name);

          return (
            <div
              key={doc.id}
              id={`doctor-card-${doc.id}`}
              className="rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-slate-700/90 p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-2xl hover:shadow-cyan-950/20"
            >
              <div className="space-y-4">
                {/* Top Badge & Registration Strip */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider ${specialty.badgeBg}`}>
                      {specialty.tag}
                    </span>
                    {doc.departmentCode && (
                      <span className="text-[10px] text-slate-500 font-mono">
                        {doc.departmentCode}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{doc.registrationNumber || 'TSMC Verified RMP'}</span>
                  </div>
                </div>

                {/* Header: Professional Medical Insignia & Doctor Profile */}
                <div className="flex items-start gap-4">
                  {/* Clinical Emblem Monogram */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${specialty.bgGradient} border ${specialty.borderColor} flex flex-col items-center justify-center shrink-0 shadow-inner relative group`}>
                    <span className="text-base font-black text-white font-mono tracking-tight">
                      {initials}
                    </span>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      <SpecialtyIcon className={`w-3.5 h-3.5 ${specialty.textColor}`} />
                      <span className="text-[9px] font-bold text-slate-300">MD</span>
                    </div>
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-white tracking-tight">{doc.name}</h3>
                    </div>
                    <p className="text-xs text-slate-400 font-medium leading-tight">{doc.qualifications}</p>
                    
                    {/* Compact Metrics Row */}
                    <div className="flex items-center gap-2.5 text-xs text-slate-300 pt-1.5 flex-wrap">
                      <span className="flex items-center gap-1 text-amber-400 font-semibold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-900/40 text-[11px]">
                        <Star className="w-3 h-3 fill-amber-400" /> {doc.rating} / 5.0
                      </span>
                      <span className="text-slate-400 text-xs font-medium">
                        • {doc.experienceYears} Years Exp
                      </span>
                      <span className="text-emerald-400 font-bold text-xs bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/40 font-mono">
                        ₹{doc.consultationFee} OPD Fee
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hospital, Schedule & Clinical Bio */}
                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Building2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="font-semibold text-slate-200 truncate">{doc.hospital}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="font-mono text-[11px]">{doc.availability}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] pt-1 leading-relaxed border-t border-slate-900/80">
                    {doc.bio}
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  id={`btn-book-${doc.id}`}
                  onClick={() => onBookWithDoctor(doc)}
                  className="py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book In-Person OPD</span>
                </button>
                <button
                  id={`btn-consult-${doc.id}`}
                  onClick={() => onRequestConsultationWithDoctor(doc)}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 hover:border-cyan-500/50 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Stethoscope className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Start Tele-Consult</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
