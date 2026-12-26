import React, { useState } from 'react';
import { User, Lock, Mail, MapPin, Phone, ShieldCheck, Stethoscope, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface AuthModalProps {
  initialMode?: 'login' | 'register';
  onLogin: (credentials: { email: string; password?: string; role?: string }) => Promise<any>;
  onRegister: (userData: any) => Promise<any>;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialMode = 'login',
  onLogin,
  onRegister,
  onClose,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<UserRole>('PATIENT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(20);
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('Hyderabad, Telangana');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [specialization, setSpecialization] = useState('General Physician');
  const [hospital, setHospital] = useState('Apollo Hospitals, Hyderabad');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Quick switch to demo team credentials
  const fillDemoAccount = (demoName: string, demoEmail: string, demoRole: UserRole = 'PATIENT') => {
    setName(demoName);
    setEmail(demoEmail);
    setRole(demoRole);
    setPassword('password123');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (mode === 'login') {
        await onLogin({ email, password, role });
        setSuccessMsg('Logged in successfully!');
        setTimeout(() => onClose(), 800);
      } else {
        await onRegister({
          name,
          email,
          password,
          role,
          age,
          gender,
          address,
          phone,
          specialization: role === 'DOCTOR' ? specialization : undefined,
          hospital: role === 'DOCTOR' ? hospital : undefined,
        });
        setSuccessMsg('Registration complete! Automatically authenticated.');
        setTimeout(() => onClose(), 800);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-md p-6 sm:p-8 space-y-6 text-white shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span>{mode === 'login' ? 'Secure Authentication' : 'Create Smart Health Account'}</span>
            </h3>
            <p className="text-xs text-slate-400">
              {mode === 'login' ? 'Sign in to access your blockchain-verified health portal.' : 'Register as a Patient or Doctor on the network.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl font-bold"
          >
            &times;
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 rounded-lg transition-colors ${
              mode === 'login' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 rounded-lg transition-colors ${
              mode === 'register' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {/* Error / Success Feedback */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Demo Fast Login Cards */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Select Team Member Patient to Login:</span>
            </span>
            <span className="text-[10px] text-cyan-400 font-mono">1-Click Fast Auth</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { id: '1', name: 'Narendra', age: 19, email: 'narendra@demo.health', role: 'Team Lead & Core', abha: '91-4820-9182-4410', city: 'Hyderabad' },
              { id: '2', name: 'Ahmed', age: 21, email: 'ahmed@demo.health', role: 'Testing & Security', abha: '91-5831-1029-5521', city: 'Hyderabad' },
              { id: '3', name: 'Teja', age: 22, email: 'teja@demo.health', role: 'Smart Contracts', abha: '91-6942-2130-6632', city: 'Hyderabad' },
              { id: '4', name: 'Rahul', age: 20, email: 'rahul@demo.health', role: 'Frontend & Records', abha: '91-7053-3241-7743', city: 'Hyderabad' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={async () => {
                  fillDemoAccount(p.name, p.email, 'PATIENT');
                  try {
                    await onLogin({ email: p.email, password: 'password123', role: 'PATIENT' });
                    setSuccessMsg(`Logged in as ${p.name} (Patient #${p.id})!`);
                    setTimeout(() => onClose(), 400);
                  } catch (e) {
                    setEmail(p.email);
                  }
                }}
                className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/60 text-left transition-all group flex flex-col justify-between space-y-1.5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-cyan-600/30 border border-cyan-500/50 flex items-center justify-center font-bold text-[10px] text-cyan-300">
                      {p.name.charAt(0)}
                    </div>
                    <strong className="text-xs text-white group-hover:text-cyan-300 transition-colors">
                      {p.id}. {p.name}
                    </strong>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900 text-cyan-400 font-mono font-semibold">
                    Age {p.age}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono truncate">{p.abha}</div>
                <div className="flex items-center justify-between text-[10px] text-emerald-400 font-semibold pt-1 border-t border-slate-900">
                  <span>{p.city}</span>
                  <span className="text-cyan-400 group-hover:underline flex items-center gap-0.5">
                    Sign in &rarr;
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => fillDemoAccount('Dr. Priya Sharma', 'priya.sharma@hospital.health', 'DOCTOR')}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-purple-300 font-mono"
            >
              🩺 Dr. Priya (Cardiology)
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount('Dr. Rajesh Rao', 'rajesh.rao@hospital.health', 'DOCTOR')}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-purple-300 font-mono"
            >
              🩺 Dr. Rajesh (Neurology)
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount('System Admin', 'admin@smarthealth.blockchain', 'ADMIN')}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-emerald-300 font-mono"
            >
              ⚡ Admin
            </button>
          </div>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Role selector */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-300">Account Role</label>
            <div className="grid grid-cols-3 gap-2">
              {(['PATIENT', 'DOCTOR', 'ADMIN'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    role === r
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-300">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Narendra"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300">Email Address</label>
            <input
              type="email"
              required
              placeholder="e.g. narendra@demo.health"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">Address / Location</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
                  placeholder="Hyderabad, Telangana"
                />
              </div>

              {role === 'DOCTOR' && (
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">Specialization</label>
                  <input
                    type="text"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 outline-none focus:border-cyan-500"
                    placeholder="Cardiology / Neurology"
                  />
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
          >
            <span>{submitting ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Create Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
