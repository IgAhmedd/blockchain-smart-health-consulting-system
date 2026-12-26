import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Stethoscope, 
  Calendar, 
  FileText, 
  Users, 
  GraduationCap, 
  Activity, 
  Heart,
  Menu,
  X,
  User,
  LogOut,
  Sparkles,
  ExternalLink,
  Github,
  Award
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { WhyBlockchain } from './components/WhyBlockchain';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorDashboard } from './components/DoctorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { BlockchainExplorerView } from './components/BlockchainExplorerView';
import { DoctorsView } from './components/DoctorsView';
import { HospitalsView } from './components/HospitalsView';
import { PatientLoginPortal } from './components/PatientLoginPortal';
import { ConsultationsView } from './components/ConsultationsView';
import { AppointmentsView } from './components/AppointmentsView';
import { HealthRecordsView } from './components/HealthRecordsView';
import { AcademicProjectModal } from './components/AcademicProjectModal';
import { AuthModal } from './components/AuthModal';
import { ApiService, SEED_HOSPITALS, SEED_PATIENTS } from './services/api';
import { 
  User as UserType, 
  Doctor, 
  Patient, 
  IndianHospital,
  Appointment, 
  Consultation, 
  HealthRecord, 
  Block, 
  BlockTransaction, 
  BlockchainValidation,
  ProjectMetadata 
} from './types';

export function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showAcademicModal, setShowAcademicModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Application Data States
  const [currentUser, setCurrentUser] = useState<UserType>({
    id: 'pat-1',
    name: 'Narendra',
    email: 'narendra@demo.health',
    role: 'PATIENT',
    age: 19,
    gender: 'Male',
    address: 'Hyderabad, Telangana',
    phone: '+91 98765 43210',
  });

  const [projectMeta, setProjectMeta] = useState<ProjectMetadata>({
    title: 'Blockchain-Based Smart Health Consulting Online System',
    domain: 'Blockchain (BC)',
    projectType: 'Academic Mini Project / B.Tech AI & Data Science',
    teamMembers: [
      { id: 1, name: 'Narendra', age: 19, location: 'Hyderabad, Telangana', role: 'Team Lead & Blockchain Core' },
      { id: 2, name: 'Ahmed', age: 21, location: 'Hyderabad, Telangana', role: 'Testing & Cryptographic Verification' },
      { id: 3, name: 'Teja', age: 22, location: 'Hyderabad, Telangana', role: 'Smart Contracts & API Integration' },
      { id: 4, name: 'Rahul', age: 20, location: 'Hyderabad, Telangana', role: 'Frontend & Health Records' },
    ],
  });

  const [users, setUsers] = useState<UserType[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [hospitals, setHospitals] = useState<IndianHospital[]>(SEED_HOSPITALS);
  const [patients, setPatients] = useState<Patient[]>(SEED_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [transactions, setTransactions] = useState<BlockTransaction[]>([]);
  const [blockchainValidation, setBlockchainValidation] = useState<BlockchainValidation | null>(null);

  // Initial Load from API
  const loadAllData = async () => {
    try {
      const [metaRes, docsRes, hospsRes, patsRes, apptsRes, cnsRes, blkRes, valRes] = await Promise.allSettled([
        ApiService.getProjectMetadata(),
        ApiService.getDoctors(),
        ApiService.getIndianHospitals(),
        ApiService.getPatients(),
        ApiService.getAppointments(),
        ApiService.getConsultations(),
        ApiService.getBlocks(),
        ApiService.validateChain(),
      ]);

      if (metaRes.status === 'fulfilled') setProjectMeta(metaRes.value);
      if (docsRes.status === 'fulfilled') setDoctors(docsRes.value);
      if (hospsRes.status === 'fulfilled') setHospitals(hospsRes.value);
      if (patsRes.status === 'fulfilled') setPatients(patsRes.value);
      if (apptsRes.status === 'fulfilled') setAppointments(apptsRes.value);
      if (cnsRes.status === 'fulfilled') setConsultations(cnsRes.value);
      if (blkRes.status === 'fulfilled') setBlocks(blkRes.value);
      if (valRes.status === 'fulfilled') setBlockchainValidation(valRes.value);

      // Load health records and transactions
      const [recRes, txRes] = await Promise.allSettled([
        ApiService.getHealthRecords(),
        ApiService.getTransactions(),
      ]);
      if (recRes.status === 'fulfilled') setHealthRecords(recRes.value);
      if (txRes.status === 'fulfilled') setTransactions(txRes.value);
    } catch (e) {
      console.warn('Initial data load completed with local fallback sync:', e);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Handlers for Role Switching & Auth
  const handleSwitchUser = (identifier: string) => {
    // Academic Project Team Members (Patients)
    if (identifier.includes('narendra')) {
      setCurrentUser({
        id: 'pat-1',
        name: 'Narendra',
        email: 'narendra@demo.health',
        role: 'PATIENT',
        age: 19,
        gender: 'Male',
        address: 'Banjara Hills, Hyderabad, Telangana',
        phone: '+91 98765 43210',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('ahmed')) {
      setCurrentUser({
        id: 'pat-2',
        name: 'Ahmed',
        email: 'ahmed@demo.health',
        role: 'PATIENT',
        age: 21,
        gender: 'Male',
        address: 'Jubilee Hills, Hyderabad, Telangana',
        phone: '+91 98765 43214',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('teja')) {
      setCurrentUser({
        id: 'pat-3',
        name: 'Teja',
        email: 'teja@demo.health',
        role: 'PATIENT',
        age: 22,
        gender: 'Male',
        address: 'Kondapur, Hyderabad, Telangana',
        phone: '+91 98765 43215',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('rahul')) {
      setCurrentUser({
        id: 'pat-4',
        name: 'Rahul',
        email: 'rahul@demo.health',
        role: 'PATIENT',
        age: 20,
        gender: 'Male',
        address: 'Secunderabad, Hyderabad, Telangana',
        phone: '+91 98765 43216',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('priya') || identifier.includes('sarah') || identifier.includes('doc-1')) {
      setCurrentUser({
        id: 'doc-1',
        name: 'Dr. Priya Sharma',
        email: 'priya.sharma@hospital.health',
        role: 'DOCTOR',
        age: 38,
        gender: 'Female',
        address: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
        phone: '+91 98111 22334',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('rajesh') || identifier.includes('doc-2')) {
      setCurrentUser({
        id: 'doc-2',
        name: 'Dr. Rajesh Rao',
        email: 'rajesh.rao@hospital.health',
        role: 'DOCTOR',
        age: 44,
        gender: 'Male',
        address: 'Yashoda Hospitals, Somajiguda, Hyderabad',
        phone: '+91 98111 22335',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('ananya') || identifier.includes('doc-3')) {
      setCurrentUser({
        id: 'doc-3',
        name: 'Dr. Ananya Reddy',
        email: 'ananya.reddy@hospital.health',
        role: 'DOCTOR',
        age: 35,
        gender: 'Female',
        address: 'Care Hospitals, Banjara Hills, Hyderabad',
        phone: '+91 98111 22336',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('vikram') || identifier.includes('doc-4')) {
      setCurrentUser({
        id: 'doc-4',
        name: 'Dr. Vikram Varma',
        email: 'vikram.varma@hospital.health',
        role: 'DOCTOR',
        age: 40,
        gender: 'Male',
        address: 'KIMS Hospitals, Secunderabad, Hyderabad',
        phone: '+91 98111 22337',
      });
      setActiveTab('dashboard');
    } else if (identifier.includes('admin') || identifier.includes('adm-1')) {
      setCurrentUser({
        id: 'adm-1',
        name: 'System Admin',
        email: 'admin@smarthealth.blockchain',
        role: 'ADMIN',
        age: 30,
        gender: 'Other',
        address: 'Secunderabad, Hyderabad',
        phone: '+91 98000 00000',
      });
      setActiveTab('dashboard');
    } else {
      handleRoleChange('PATIENT');
    }
  };

  const handleRoleChange = (role: 'PATIENT' | 'DOCTOR' | 'ADMIN') => {
    if (role === 'PATIENT') {
      handleSwitchUser('narendra');
    } else if (role === 'DOCTOR') {
      handleSwitchUser('priya');
    } else {
      handleSwitchUser('admin');
    }
  };

  const handleLogin = async (credentials: any) => {
    const res = await ApiService.login(credentials);
    if (res.user) {
      setCurrentUser(res.user);
      setActiveTab('dashboard');
    }
    return res;
  };

  const handleRegister = async (userData: any) => {
    const res = await ApiService.register(userData);
    if (res.user) {
      setCurrentUser(res.user);
      setActiveTab('dashboard');
    }
    return res;
  };

  const handleLogout = () => {
    setShowAuthModal(true);
    setAuthMode('login');
  };

  // Appointment & Consultation Handlers
  const handleBookAppointment = async (bookingData: any) => {
    const newApt = await ApiService.bookAppointment({
      ...bookingData,
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientEmail: currentUser.email,
    });
    setAppointments((prev) => [newApt, ...prev]);
    return newApt;
  };

  const handleUpdateAppointmentStatus = async (
    id: string,
    status: 'Completed' | 'Confirmed' | 'Scheduled' | 'Pending'
  ) => {
    const updated = await ApiService.updateAppointmentStatus(id, status);
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status, completedAt: status === 'Completed' ? new Date().toISOString() : apt.completedAt } : apt))
    );
    return updated;
  };

  const handleRequestConsultation = async (requestData: any) => {
    const newCns = await ApiService.requestConsultation({
      ...requestData,
      patientId: currentUser.id,
      patientName: currentUser.name,
      patientAge: currentUser.age,
      patientGender: currentUser.gender,
    });
    setConsultations((prev) => [newCns, ...prev]);
    return newCns;
  };

  const handleCompleteConsultation = async (
    consultationId: string,
    diagnosis: string,
    prescription: string,
    doctorNotes: string,
    vitals?: any
  ) => {
    const res = await ApiService.completeConsultation(
      consultationId,
      diagnosis,
      prescription,
      doctorNotes,
      vitals
    );

    // Refresh consultations, blocks, and records
    await loadAllData();
    return res;
  };

  // Blockchain Operations
  const handleValidateChain = async () => {
    const res = await ApiService.validateChain();
    setBlockchainValidation(res);
    return res;
  };

  const handleVerifyRecord = async (recordId: string) => {
    return await ApiService.verifyRecord(recordId);
  };

  const handleTamperRecord = async (recordId: string, fakeDiagnosis: string) => {
    const res = await ApiService.tamperRecord(recordId, fakeDiagnosis);
    await loadAllData();
    return res;
  };

  const handleTamperBlock = async (blockIndex: number) => {
    const res = await ApiService.tamperBlock(blockIndex);
    await loadAllData();
    return res;
  };

  const handleRestoreBlockchain = async () => {
    const res = await ApiService.restoreBlockchain();
    await loadAllData();
    return res;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950 font-sans">
      {/* Main Navigation Header */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        setActiveTab={setActiveTab}
        onRoleChange={handleRoleChange}
        onSwitchUser={handleSwitchUser}
        onLogout={handleLogout}
        onOpenAuthModal={(mode) => {
          setAuthMode(mode);
          setShowAuthModal(true);
        }}
        onOpenAcademicModal={() => setShowAcademicModal(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {activeTab === 'home' && (
          <div className="space-y-12">
            <HeroSection
              onExploreDoctors={() => setActiveTab('doctors')}
              onExploreBlockchain={() => setActiveTab('blockchain')}
              onOpenConsultation={() => {
                if (currentUser.role === 'PATIENT') {
                  setActiveTab('consultations');
                } else {
                  setActiveTab('dashboard');
                }
              }}
            />
            <ServicesSection onSelectService={(tab) => setActiveTab(tab)} />
            <HowItWorks onStart={() => setActiveTab('doctors')} />
            <WhyBlockchain onOpenExplorer={() => setActiveTab('blockchain')} />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <>
            {currentUser.role === 'PATIENT' && (
              <PatientDashboard
                currentUser={currentUser}
                appointments={appointments}
                consultations={consultations}
                healthRecords={healthRecords}
                onBookAppointment={() => setActiveTab('appointments')}
                onRequestConsultation={() => setActiveTab('consultations')}
                onVerifyRecord={handleVerifyRecord}
                onViewBlockchain={() => setActiveTab('blockchain')}
                onSwitchUser={handleSwitchUser}
                onViewAllPatients={() => setActiveTab('patient-portals')}
                onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
              />
            )}
            {currentUser.role === 'DOCTOR' && (
              <DoctorDashboard
                currentUser={currentUser}
                consultations={consultations}
                appointments={appointments}
                healthRecords={healthRecords}
                onCompleteConsultation={handleCompleteConsultation}
                onUpdateAppointment={async () => {}}
                onViewBlockchain={() => setActiveTab('blockchain')}
              />
            )}
            {currentUser.role === 'ADMIN' && (
              <AdminDashboard
                users={users.length ? users : [currentUser]}
                doctors={doctors}
                patients={patients}
                appointments={appointments}
                consultations={consultations}
                healthRecords={healthRecords}
                blockchainValidation={blockchainValidation}
                onValidateBlockchain={handleValidateChain}
                onRestoreBlockchain={handleRestoreBlockchain}
                onViewBlockchain={() => setActiveTab('blockchain')}
              />
            )}
          </>
        )}

        {activeTab === 'hospitals' && (
          <HospitalsView
            hospitals={hospitals}
            doctors={doctors}
            onSelectDoctor={(doc) => {
              setActiveTab('doctors');
            }}
            onBookAppointment={(hospName) => {
              setActiveTab('appointments');
            }}
          />
        )}

        {activeTab === 'patient-portals' && (
          <PatientLoginPortal
            patients={patients}
            currentUserId={currentUser.id}
            onLoginAsPatient={(patient) => {
              handleSwitchUser(patient.email);
            }}
            onNavigateToDashboard={() => {
              setActiveTab('dashboard');
            }}
            onBookAppointmentForPatient={(patient) => {
              handleSwitchUser(patient.email);
              setActiveTab('appointments');
            }}
            healthRecords={healthRecords}
            appointments={appointments}
            consultations={consultations}
          />
        )}

        {activeTab === 'doctors' && (
          <DoctorsView
            doctors={doctors}
            onBookWithDoctor={(doc) => setActiveTab('appointments')}
            onRequestConsultationWithDoctor={(doc) => setActiveTab('consultations')}
          />
        )}

        {activeTab === 'consultations' && (
          <ConsultationsView
            currentUser={currentUser}
            consultations={consultations}
            doctors={doctors}
            onRequestConsultation={handleRequestConsultation}
            onViewBlockchain={() => setActiveTab('blockchain')}
          />
        )}

        {activeTab === 'appointments' && (
          <AppointmentsView
            currentUser={currentUser}
            appointments={appointments}
            doctors={doctors}
            onBookAppointment={handleBookAppointment}
            onUpdateStatus={handleUpdateAppointmentStatus}
          />
        )}

        {activeTab === 'blockchain' && (
          <BlockchainExplorerView
            blocks={blocks}
            transactions={transactions}
            healthRecords={healthRecords}
            onValidateChain={handleValidateChain}
            onVerifyRecord={handleVerifyRecord}
            onTamperRecord={handleTamperRecord}
            onTamperBlock={handleTamperBlock}
            onRestoreBlockchain={handleRestoreBlockchain}
          />
        )}

        {activeTab === 'records' && (
          <HealthRecordsView
            healthRecords={healthRecords}
            onVerifyRecord={handleVerifyRecord}
            onViewBlockchain={() => setActiveTab('blockchain')}
          />
        )}
      </main>

      {/* Modals */}
      {showAcademicModal && (
        <AcademicProjectModal
          metadata={projectMeta}
          onClose={() => setShowAcademicModal(false)}
        />
      )}

      {showAuthModal && (
        <AuthModal
          initialMode={authMode}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onClose={() => setShowAuthModal(false)}
        />
      )}

      {/* Global Academic Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 text-xs text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1 */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <div className="w-7 h-7 rounded-lg bg-cyan-500 text-slate-950 flex items-center justify-center font-black text-sm">
                  BC
                </div>
                <span>Blockchain Smart Health System</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-md">
                An academic mini-project demonstrating cryptographic SHA-256 integrity proofs, off-chain EHR storage, Proof-of-Work block mining, and tamper-evident healthcare consulting.
              </p>
              <div className="flex items-center gap-3 text-[11px] text-cyan-400 font-medium">
                <span>Domain: Blockchain (BC)</span>
                <span>•</span>
                <span>B.Tech AI & Data Science</span>
                <span>•</span>
                <span>Hyderabad, Telangana</span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-2">
              <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Quick Navigation</h4>
              <ul className="space-y-1.5 text-xs">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-cyan-300">Home & Overview</button></li>
                <li><button onClick={() => setActiveTab('doctors')} className="hover:text-cyan-300">Verified Doctors</button></li>
                <li><button onClick={() => setActiveTab('consultations')} className="hover:text-cyan-300">Online Consultations</button></li>
                <li><button onClick={() => setActiveTab('appointments')} className="hover:text-cyan-300">Appointment Bookings</button></li>
                <li><button onClick={() => setActiveTab('blockchain')} className="hover:text-cyan-300">Blockchain Explorer</button></li>
              </ul>
            </div>

            {/* Col 3: Academic Team */}
            <div className="space-y-2">
              <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Student Project Team</h4>
              <ul className="space-y-1 text-[11px] text-slate-300">
                <li>1. <strong>Narendra</strong> (Age 19) &bull; Hyderabad</li>
                <li>2. <strong>Ahmed</strong> (Age 21) &bull; Hyderabad</li>
                <li>3. <strong>Teja</strong> (Age 22) &bull; Hyderabad</li>
                <li>4. <strong>Rahul</strong> (Age 20) &bull; Hyderabad</li>
              </ul>
              <div className="pt-1">
                <button
                  onClick={() => setShowAcademicModal(true)}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold text-xs underline"
                >
                  View Full Academic Viva Documentation &rarr;
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <p>&copy; {new Date().getFullYear()} Blockchain-Based Smart Health Consulting Online System. Academic Project Demo Data.</p>
            <p>Developed with Python / Flask &bull; React &bull; SHA-256 Proof of Work &bull; SQLite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
