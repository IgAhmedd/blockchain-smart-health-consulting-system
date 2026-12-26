import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Award, 
  BedDouble, 
  Search, 
  Filter, 
  Stethoscope, 
  ExternalLink, 
  Cpu, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  Star
} from 'lucide-react';
import { IndianHospital, Doctor } from '../types';

interface HospitalsViewProps {
  hospitals: IndianHospital[];
  doctors: Doctor[];
  onSelectDoctor: (doctor: Doctor) => void;
  onBookAppointment: (hospitalName: string) => void;
}

export const HospitalsView: React.FC<HospitalsViewProps> = ({
  hospitals,
  doctors,
  onSelectDoctor,
  onBookAppointment,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedSpeciality, setSelectedSpeciality] = useState<string>('All');
  const [selectedHospitalForModal, setSelectedHospitalForModal] = useState<IndianHospital | null>(null);

  const cities = ['All', 'Hyderabad', 'Bengaluru', 'New Delhi', 'Bibinagar / New Delhi'];

  const allSpecialities = [
    'All',
    'Cardiology',
    'Neurology',
    'Oncology',
    'Organ Transplant',
    'Orthopedics',
    'General Medicine',
    'Pediatrics',
    'Dermatology',
    'Robotic Surgery'
  ];

  const filteredHospitals = hospitals.filter((hosp) => {
    const matchesSearch = 
      hosp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hosp.specialities.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCity = selectedCity === 'All' || hosp.city.toLowerCase().includes(selectedCity.toLowerCase());
    const matchesSpeciality = selectedSpeciality === 'All' || hosp.specialities.some((s) => s.toLowerCase().includes(selectedSpeciality.toLowerCase()));

    return matchesSearch && matchesCity && matchesSpeciality;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>AUTHENTIC INDIAN HOSPITAL NETWORK & VALIDATOR NODES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Top Indian Hospitals & Healthcare Consortium
          </h1>
          <p className="text-sm text-slate-300">
            Explore accredited Indian hospital chains (Apollo, Yashoda, Care, KIMS, AIIMS, Fortis, Manipal, Max) integrated with our decentralized medical blockchain consensus network.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-6 space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search Indian hospitals by name, city, or medical speciality..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 outline-none focus:border-cyan-500"
              />
            </div>

            {/* City Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCity === city
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Specialities Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1">
            <span className="text-[11px] text-slate-400 font-semibold shrink-0">Speciality:</span>
            {allSpecialities.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpeciality(spec)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors ${
                  selectedSpeciality === spec
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Network Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1">
          <span className="text-[11px] text-slate-400 font-semibold uppercase">Network Hospitals</span>
          <div className="text-2xl font-black text-white">{hospitals.length} Chains</div>
          <p className="text-[10px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> NABH / JCI Accredited
          </p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1">
          <span className="text-[11px] text-slate-400 font-semibold uppercase">Total Bed Capacity</span>
          <div className="text-2xl font-black text-cyan-400">
            {hospitals.reduce((acc, h) => acc + h.bedCount, 0).toLocaleString()}+ Beds
          </div>
          <p className="text-[10px] text-slate-400">Across Hyderabad & India</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1">
          <span className="text-[11px] text-slate-400 font-semibold uppercase">Blockchain Nodes</span>
          <div className="text-2xl font-black text-purple-400">10 Mining Nodes</div>
          <p className="text-[10px] text-purple-300">Proof-of-Authority Consortium</p>
        </div>
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1">
          <span className="text-[11px] text-slate-400 font-semibold uppercase">Emergency Helplines</span>
          <div className="text-2xl font-black text-amber-400">24/7 Active</div>
          <p className="text-[10px] text-slate-400">1066 (Apollo) • 1056 (Yashoda)</p>
        </div>
      </div>

      {/* Hospitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredHospitals.map((hosp) => {
          const affiliatedDocs = doctors.filter((d) => 
            d.hospital.toLowerCase().includes(hosp.name.toLowerCase()) ||
            hosp.name.toLowerCase().includes(d.hospital.split(',')[0].toLowerCase())
          );

          return (
            <div
              key={hosp.id}
              id={`hospital-card-${hosp.id}`}
              className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-xl hover:shadow-cyan-950/20"
            >
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-start gap-4">
                  <img
                    src={hosp.imageUrl}
                    alt={hosp.name}
                    className="w-20 h-20 rounded-2xl object-cover border border-slate-700 shrink-0"
                  />
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-white truncate">{hosp.name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-[10px] font-semibold">
                        {hosp.city}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-400 font-medium">{hosp.type}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-300 pt-0.5 flex-wrap">
                      <span className="flex items-center gap-1 text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" /> {hosp.rating}
                      </span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <BedDouble className="w-3.5 h-3.5 text-cyan-400" /> {hosp.bedCount} Beds
                      </span>
                      <span className="text-[11px] text-slate-400">Est. {hosp.establishedYear}</span>
                    </div>
                  </div>
                </div>

                {/* Badges & Accreditations */}
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                      <Award className="w-3.5 h-3.5" /> {hosp.accreditation}
                    </span>
                    <span className="flex items-center gap-1 text-purple-400 font-mono text-[10px] bg-purple-950/50 px-2 py-0.5 rounded border border-purple-800/60">
                      <Cpu className="w-3 h-3" /> {hosp.validatorNode}
                    </span>
                  </div>

                  <div className="flex items-start gap-1.5 text-slate-400 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{hosp.address}</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300 text-[11px] flex-wrap pt-1 border-t border-slate-800/60">
                    <span className="flex items-center gap-1 text-red-300 font-semibold">
                      <Phone className="w-3 h-3 text-red-400" /> Helpline: {hosp.emergencyHelpline}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Mail className="w-3 h-3 text-cyan-400" /> {hosp.contactEmail}
                    </span>
                  </div>
                </div>

                {/* Medical Specialities */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-slate-400 font-semibold">Centers of Excellence:</span>
                  <div className="flex flex-wrap gap-1">
                    {hosp.specialities.map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-medium border border-slate-700/60"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Affiliated Doctors in this hospital */}
                {affiliatedDocs.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="text-[11px] text-cyan-400 font-semibold">
                      Verified Doctors at this Hospital ({affiliatedDocs.length}):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {affiliatedDocs.map((doc) => (
                        <button
                          key={doc.id}
                          onClick={() => onSelectDoctor(doc)}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/50 border border-cyan-800/60 text-[11px] text-cyan-200 transition-colors"
                        >
                          <Stethoscope className="w-3 h-3 text-cyan-400" />
                          <span>{doc.name} ({doc.specialization})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  id={`btn-book-hosp-${hosp.id}`}
                  onClick={() => onBookAppointment(hosp.name)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-cyan-500/20"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book at {hosp.name.split(' ')[0]}</span>
                </button>
                <button
                  onClick={() => setSelectedHospitalForModal(hosp)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hospital Detail Modal */}
      {selectedHospitalForModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-700 max-w-lg w-full p-6 space-y-5 text-white shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-semibold">
                  <ShieldCheck className="w-3 h-3" /> NABH Verified Indian Hospital Chain
                </div>
                <h3 className="text-xl font-extrabold text-white">{selectedHospitalForModal.name}</h3>
                <p className="text-xs text-slate-300">{selectedHospitalForModal.type} • {selectedHospitalForModal.city}</p>
              </div>
              <button
                onClick={() => setSelectedHospitalForModal(null)}
                className="text-slate-400 hover:text-white text-2xl font-bold"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Bed Count</span>
                  <div className="text-lg font-bold text-cyan-400">{selectedHospitalForModal.bedCount} Beds</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Accreditation</span>
                  <div className="text-sm font-bold text-emerald-300">{selectedHospitalForModal.accreditation}</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-semibold">Full Address</span>
                <p className="text-slate-200 text-xs">{selectedHospitalForModal.address}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-[10px] uppercase font-semibold">Blockchain Consensus Node</span>
                <div className="flex items-center gap-2 font-mono text-purple-300">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>{selectedHospitalForModal.validatorNode}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 space-y-1">
                <span className="text-red-400 text-[10px] uppercase font-semibold">Emergency Ambulance Helpline</span>
                <p className="text-red-200 font-bold text-sm">{selectedHospitalForModal.emergencyHelpline}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => {
                  onBookAppointment(selectedHospitalForModal.name);
                  setSelectedHospitalForModal(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
              >
                Book Appointment at {selectedHospitalForModal.name.split(' ')[0]}
              </button>
              <button
                onClick={() => setSelectedHospitalForModal(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
