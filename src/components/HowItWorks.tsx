import React from 'react';
import { UserCheck, Search, CalendarPlus, FileSpreadsheet, ShieldCheck, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onStart: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStart }) => {
  const steps = [
    {
      num: '01',
      title: 'Register & Setup Profile',
      desc: 'Create your patient or doctor account with medical history and contact info.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'Find a Specialist',
      desc: 'Browse verified doctors by specialization, experience, hospital affiliation, and rating.',
      icon: Search,
    },
    {
      num: '03',
      title: 'Book Consultation',
      desc: 'Schedule appointment slots or submit immediate clinical symptoms for review.',
      icon: CalendarPlus,
    },
    {
      num: '04',
      title: 'Receive Doctor Guidance',
      desc: 'Doctor examines symptoms, adds clinical notes, diagnosis, and prescription.',
      icon: FileSpreadsheet,
    },
    {
      num: '05',
      title: 'Record Verification',
      desc: 'System computes SHA-256 hash, mines block, and anchors the cryptographic proof.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="how-it-works-section" className="py-20 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            End-to-End Clinical Flow
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            How The Smart Health Platform Works
          </p>
          <p className="text-slate-400 text-sm sm:text-base">
            From patient appointment scheduling to cryptographic immutable blockchain anchoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                id={`step-card-${step.num}`}
                className="relative rounded-2xl bg-slate-950/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-cyan-400 font-mono">
                      {step.num}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-100 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-cyan-400 font-medium flex items-center gap-1">
                  <span>Step {idx + 1} of 5</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20"
          >
            <span>Experience Full Workflow</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
