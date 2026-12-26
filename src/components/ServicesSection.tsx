import React from 'react';
import { 
  Stethoscope, 
  CalendarCheck2, 
  FileText, 
  ShieldCheck, 
  LockKeyhole, 
  History,
  ArrowRight
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceKey: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const services = [
    {
      id: 'online-consultation',
      title: 'Online Consultation',
      description: 'Connect with specialized doctors in Cardiology, Neurology, Dermatology, and Internal Medicine from home.',
      icon: Stethoscope,
      accent: 'from-cyan-500/20 to-blue-500/10',
      iconColor: 'text-cyan-400',
      actionKey: 'consultations',
    },
    {
      id: 'doctor-appointment',
      title: 'Doctor Appointment',
      description: 'Schedule appointments with real-time slot availability, conflict prevention, and instant confirmation.',
      icon: CalendarCheck2,
      accent: 'from-blue-500/20 to-indigo-500/10',
      iconColor: 'text-blue-400',
      actionKey: 'appointments',
    },
    {
      id: 'digital-health-records',
      title: 'Digital Health Records',
      description: 'Structured diagnosis summaries, digital prescriptions, and patient vitals organized in a clean medical dossier.',
      icon: FileText,
      accent: 'from-emerald-500/20 to-teal-500/10',
      iconColor: 'text-emerald-400',
      actionKey: 'records',
    },
    {
      id: 'blockchain-verification',
      title: 'Blockchain Verification',
      description: 'Cryptographic SHA-256 fingerprint verification ensuring medical records are 100% authentic and untampered.',
      icon: ShieldCheck,
      accent: 'from-amber-500/20 to-orange-500/10',
      iconColor: 'text-amber-400',
      actionKey: 'blockchain',
    },
    {
      id: 'secure-patient-access',
      title: 'Secure Patient Access',
      description: 'Role-based access control protecting patient privacy while allowing seamless sharing with authorized physicians.',
      icon: LockKeyhole,
      accent: 'from-purple-500/20 to-pink-500/10',
      iconColor: 'text-purple-400',
      actionKey: 'dashboard',
    },
    {
      id: 'consultation-history',
      title: 'Consultation History',
      description: 'Complete auditable timeline of every medical interaction, doctor notes, and block transaction references.',
      icon: History,
      accent: 'from-sky-500/20 to-cyan-500/10',
      iconColor: 'text-sky-400',
      actionKey: 'consultations',
    },
  ];

  return (
    <section id="services-section" className="py-20 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Comprehensive Platform Capabilities
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Integrated Healthcare & Blockchain Services
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Bridging clinical telemedicine workflows with immutable decentralized verification technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                id={`card-service-${srv.id}`}
                onClick={() => onSelectService(srv.actionKey)}
                className="group relative rounded-2xl bg-slate-900/80 border border-slate-800/90 p-6 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${srv.accent} border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${srv.iconColor}`} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-800/80 flex items-center text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 gap-1">
                  <span>Explore Feature</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
