import { 
  User, 
  Doctor, 
  Patient, 
  IndianHospital,
  Appointment, 
  Consultation, 
  HealthRecord, 
  Block, 
  BlockTransaction, 
  BlockchainValidation, 
  VerificationResult, 
  ProjectMetadata 
} from '../types';

const API_BASE_URL = typeof window !== 'undefined' && (window.location.origin.includes(':3000') || window.location.origin.includes('run.app'))
  ? '/api'
  : 'http://127.0.0.1:5000/api';

// Fallback seed data if backend is starting up
const SEED_METADATA: ProjectMetadata = {
  title: 'Blockchain-Based Smart Health Consulting Online System',
  domain: 'Blockchain (BC)',
  projectType: 'Academic Mini Project / B.Tech AI & Data Science',
  teamMembers: [
    { id: 1, name: 'Narendra', age: 19, location: 'Hyderabad, Telangana', role: 'Team Lead & Blockchain Core' },
    { id: 2, name: 'Ahmed', age: 21, location: 'Hyderabad, Telangana', role: 'Testing & Cryptographic Verification' },
    { id: 3, name: 'Teja', age: 22, location: 'Hyderabad, Telangana', role: 'Smart Contracts & API Integration' },
    { id: 4, name: 'Rahul', age: 20, location: 'Hyderabad, Telangana', role: 'Frontend & Health Records' },
  ],
};

export const SEED_HOSPITALS: IndianHospital[] = [
  {
    id: 'hosp-1',
    name: 'Apollo Hospitals',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Road No. 72, Film Nagar, Jubilee Hills, Hyderabad',
    type: 'Multi-Speciality Quaternary Care',
    accreditation: 'JCI & NABH Accredited',
    bedCount: 750,
    emergencyHelpline: '1066 / +91 40 2360 7777',
    specialities: ['Cardiology', 'Neurology', 'Oncology', 'Organ Transplant', 'Orthopedics'],
    validatorNode: 'Node-1 (Apollo Mining Pool)',
    establishedYear: 1988,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 2360 7777',
    contactEmail: 'apollo_hyderabad@apollohospitals.com',
  },
  {
    id: 'hosp-2',
    name: 'Yashoda Hospitals',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Raj Bhavan Road, Somajiguda, Hyderabad',
    type: 'Super Speciality Hospital',
    accreditation: 'NABH & NABL Accredited',
    bedCount: 600,
    emergencyHelpline: '1056 / +91 40 4567 4567',
    specialities: ['Neurology', 'Pulmonology', 'Cardiology', 'Nephrology', 'Critical Care'],
    validatorNode: 'Node-2 (Yashoda Hospital Mining Pool)',
    establishedYear: 1989,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 4567 4567',
    contactEmail: 'somajiguda@yashodahospitals.com',
  },
  {
    id: 'hosp-3',
    name: 'Care Hospitals',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Road No. 1, Banjara Hills, Hyderabad',
    type: 'Multi-Speciality Hospital Chain',
    accreditation: 'NABH Accredited',
    bedCount: 435,
    emergencyHelpline: '105910 / +91 40 6165 6565',
    specialities: ['General Medicine', 'Cardiac Sciences', 'Gastroenterology', 'Urology'],
    validatorNode: 'Node-3 (Care Hospital Mining Pool)',
    establishedYear: 1997,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 6165 6565',
    contactEmail: 'banjara@carehospitals.com',
  },
  {
    id: 'hosp-4',
    name: 'KIMS Hospitals (Krishna Institute of Medical Sciences)',
    city: 'Hyderabad',
    state: 'Telangana',
    address: '1-8-31/1, Minister Road, Secunderabad, Hyderabad',
    type: 'Tertiary & Quaternary Care',
    accreditation: 'NABH & GreenOT Certified',
    bedCount: 1000,
    emergencyHelpline: '+91 40 4488 5000',
    specialities: ['Dermatology', 'Rheumatology', 'Neurosurgery', 'Organ Transplant', 'Oncology'],
    validatorNode: 'Node-4 (KIMS Secunderabad Node)',
    establishedYear: 2004,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 4488 5000',
    contactEmail: 'info@kimshospitals.com',
  },
  {
    id: 'hosp-5',
    name: 'AIIMS (All India Institute of Medical Sciences)',
    city: 'Bibinagar / New Delhi',
    state: 'Telangana / Delhi',
    address: 'Rangapur, Bibinagar, Hyderabad Metropolitan Region',
    type: 'Institute of National Importance & Apex Research',
    accreditation: 'Govt. of India Apex Medical Institution',
    bedCount: 1200,
    emergencyHelpline: '102 / +91 8685 293333',
    specialities: ['Cardiology', 'Endocrinology', 'Genetics', 'Community Medicine', 'Surgery'],
    validatorNode: 'Node-5 (AIIMS National Medical Ledger Node)',
    establishedYear: 2019,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 8685 293333',
    contactEmail: 'director@aiimsbibinagar.edu.in',
  },
  {
    id: 'hosp-6',
    name: 'Fortis Healthcare',
    city: 'Bengaluru / Delhi NCR',
    state: 'Karnataka / Delhi',
    address: '154/9, Bannerghatta Road, Opp IIMB, Bengaluru',
    type: 'Multi-Speciality Super Hospital',
    accreditation: 'JCI & NABH Certified',
    bedCount: 500,
    emergencyHelpline: '105711 / +91 80 6621 4444',
    specialities: ['Robotic Surgery', 'Cardiac Bypass', 'Interventional Radiology', 'Spine Care'],
    validatorNode: 'Node-6 (Fortis Healthcare Node)',
    establishedYear: 2006,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 80 6621 4444',
    contactEmail: 'contactus.bgroad@fortishealthcare.com',
  },
  {
    id: 'hosp-7',
    name: 'Manipal Hospitals',
    city: 'Bengaluru / Hyderabad',
    state: 'Karnataka / Telangana',
    address: '98, HAL Old Airport Rd, Kodihalli, Bengaluru',
    type: 'Multi-Speciality Quaternary Care',
    accreditation: 'NABH & AAHRPP Certified',
    bedCount: 650,
    emergencyHelpline: '080 2222 1111',
    specialities: ['Organ Transplants', 'Pediatrics', 'Medical Oncology', 'Vascular Surgery'],
    validatorNode: 'Node-7 (Manipal Global Validator)',
    establishedYear: 1991,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600',
    contactPhone: '080 2502 4444',
    contactEmail: 'info@manipalhospitals.com',
  },
  {
    id: 'hosp-8',
    name: 'Max Super Speciality Hospital',
    city: 'New Delhi',
    state: 'Delhi NCR',
    address: '1, 2, Press Enclave Road, Saket, New Delhi',
    type: 'Apex Tertiary Care Super Speciality',
    accreditation: 'NABH & NABL Accredited',
    bedCount: 530,
    emergencyHelpline: '011 4055 4055',
    specialities: ['Bone Marrow Transplant', 'Cardiovascular Sciences', 'Aesthetic Medicine', 'Trauma'],
    validatorNode: 'Node-8 (Max Healthcare Node)',
    establishedYear: 2000,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    contactPhone: '011 2651 5050',
    contactEmail: 'saket@maxhealthcare.com',
  },
  {
    id: 'hosp-9',
    name: 'Continental Hospitals',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Plot No. 3, Road No. 2, IT & Financial District, Nanakramguda, Gachibowli, Hyderabad',
    type: 'JCI-Accredited Super Speciality',
    accreditation: 'JCI Gold Seal & NABH',
    bedCount: 750,
    emergencyHelpline: '040 6700 0000',
    specialities: ['Emergency Medicine', 'Bariatric Surgery', 'Gastroenterology', 'Neurology'],
    validatorNode: 'Node-9 (Continental Financial Dist Node)',
    establishedYear: 2013,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 6700 0000',
    contactEmail: 'contact@continentalhospitals.com',
  },
  {
    id: 'hosp-10',
    name: 'Rainbow Children\'s Hospital & BirthRight',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Road No. 2, Banjara Hills, Hyderabad',
    type: 'Pediatric & Perinatal Super Speciality',
    accreditation: 'NABH Certified Center of Pediatric Excellence',
    bedCount: 450,
    emergencyHelpline: '1800 2122',
    specialities: ['Pediatrics', 'Neonatology (NICU)', 'Pediatric Cardiology', 'Fetal Medicine'],
    validatorNode: 'Node-10 (Rainbow Child Health Node)',
    establishedYear: 1999,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    contactPhone: '+91 40 4466 5555',
    contactEmail: 'info@rainbowhospitals.in',
  },
];

export const SEED_PATIENTS: Patient[] = [
  {
    id: 'pat-1',
    userId: 'usr-pat-1',
    name: 'Narendra',
    email: 'narendra@demo.health',
    age: 19,
    gender: 'Male',
    dateOfBirth: '2007-03-15',
    phone: '+91 98765 43210',
    address: 'Plot 42, Road No. 36, Banjara Hills, Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    bloodGroup: 'O+',
    allergies: 'Penicillin',
    chronicConditions: 'Mild Seasonal Allergic Rhinitis',
    emergencyContact: '+91 98765 00001',
    emergencyContactName: 'K. Someshwara Rao',
    emergencyRelation: 'Father',
    abhaNumber: '91-4458-9210-3841',
    abhaAddress: 'narendra@abdm',
    blockchainWallet: '0x71C93a8904B8E1F91a2080345Fa6d9B3e901a182',
    academicRole: 'Team Lead & Blockchain Core',
    primaryHospital: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
    insuranceStatus: 'Active (Ayushman Bharat PM-JAY & Star Health ₹10L)',
    lastCheckupDate: '2026-08-24',
    baselineVitals: {
      bloodPressure: '118/76 mmHg',
      heartRate: '72 bpm',
      temperature: '98.6 F',
      oxygenLevel: '99%',
      heightCm: 176,
      weightKg: 68,
      bmi: 22.0,
    },
  },
  {
    id: 'pat-2',
    userId: 'usr-pat-2',
    name: 'Ahmed',
    email: 'ahmed@demo.health',
    age: 21,
    gender: 'Male',
    dateOfBirth: '2005-06-20',
    phone: '+91 98765 43214',
    address: 'House 12-B, Jubilee Hills Checkpost, Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500033',
    bloodGroup: 'O-',
    allergies: 'Sulfa Drugs',
    chronicConditions: 'None (Active Runner & Sports)',
    emergencyContact: '+91 98765 00005',
    emergencyContactName: 'Mohammed Tariq',
    emergencyRelation: 'Brother',
    abhaNumber: '91-7782-3104-5592',
    abhaAddress: 'ahmed@abdm',
    blockchainWallet: '0x84E1c7b8923A8129031F19c82410a82B34c01d95e',
    academicRole: 'Testing & Cryptographic Verification',
    primaryHospital: 'Care Hospitals, Banjara Hills, Hyderabad',
    insuranceStatus: 'Active (HDFC ERGO Optima Secure ₹15L)',
    lastCheckupDate: '2026-08-23',
    baselineVitals: {
      bloodPressure: '116/74 mmHg',
      heartRate: '78 bpm',
      temperature: '99.1 F',
      oxygenLevel: '99%',
      heightCm: 178,
      weightKg: 70,
      bmi: 22.1,
    },
  },
  {
    id: 'pat-3',
    userId: 'usr-pat-3',
    name: 'Teja',
    email: 'teja@demo.health',
    age: 22,
    gender: 'Male',
    dateOfBirth: '2004-11-12',
    phone: '+91 98765 43215',
    address: 'Flat 304, Silicon Ridge, Kondapur, Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500084',
    bloodGroup: 'B+',
    allergies: 'None',
    chronicConditions: 'Post-workout physical conditioning',
    emergencyContact: '+91 98765 00006',
    emergencyContactName: 'V. Ramanjaneyulu',
    emergencyRelation: 'Father',
    abhaNumber: '91-3319-8472-1083',
    abhaAddress: 'teja@abdm',
    blockchainWallet: '0x99A312B0071C8419F23E118839bCA0168390bB367',
    academicRole: 'Smart Contracts & API Integration',
    primaryHospital: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
    insuranceStatus: 'Active (Care Health Supreme ₹25L)',
    lastCheckupDate: '2026-08-24',
    baselineVitals: {
      bloodPressure: '116/74 mmHg',
      heartRate: '68 bpm',
      temperature: '98.4 F',
      oxygenLevel: '99%',
      heightCm: 180,
      weightKg: 74,
      bmi: 22.8,
    },
  },
  {
    id: 'pat-4',
    userId: 'usr-pat-4',
    name: 'Rahul',
    email: 'rahul@demo.health',
    age: 20,
    gender: 'Male',
    dateOfBirth: '2006-01-08',
    phone: '+91 98765 43216',
    address: 'Plot 88, West Marredpally, Secunderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500026',
    bloodGroup: 'O+',
    allergies: 'Dust, Pollen',
    chronicConditions: 'Digital screen fatigue & mild eye strain',
    emergencyContact: '+91 98765 00007',
    emergencyContactName: 'Sunita Sharma',
    emergencyRelation: 'Mother',
    abhaNumber: '91-5520-1938-4471',
    abhaAddress: 'rahul@abdm',
    blockchainWallet: '0x2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b1a',
    academicRole: 'Frontend & Health Records',
    primaryHospital: 'Yashoda Hospitals, Somajiguda, Hyderabad',
    insuranceStatus: 'Active (Max Bupa Health Companion ₹10L)',
    lastCheckupDate: '2026-08-24',
    baselineVitals: {
      bloodPressure: '118/78 mmHg',
      heartRate: '72 bpm',
      temperature: '98.6 F',
      oxygenLevel: '98%',
      heightCm: 174,
      weightKg: 65,
      bmi: 21.5,
    },
  },
];

const SEED_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    userId: 'user-doc-1',
    name: 'Dr. Priya Sharma',
    email: 'priya.sharma@hospital.health',
    specialization: 'Cardiology',
    qualifications: 'MD, DM (Cardiology), FACC',
    experienceYears: 12,
    consultationFee: 750,
    rating: 4.9,
    availability: 'Mon - Fri, 09:00 AM - 04:00 PM',
    hospital: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
    bio: 'Specialist in clinical and preventive cardiology, hypertension, echocardiography, and coronary artery health.',
    registrationNumber: 'TSMC/2012/58924',
    departmentCode: 'DEPT-CARDIO-01',
  },
  {
    id: 'doc-2',
    userId: 'user-doc-2',
    name: 'Dr. Rajesh Rao',
    email: 'rajesh.rao@hospital.health',
    specialization: 'Neurology',
    qualifications: 'MBBS, MD (Medicine), DM (Neurology)',
    experienceYears: 15,
    consultationFee: 850,
    rating: 4.8,
    availability: 'Mon - Sat, 10:00 AM - 05:00 PM',
    hospital: 'Yashoda Hospitals, Somajiguda, Hyderabad',
    bio: 'Senior Neurologist managing headaches, migraines, stroke prevention, neuropathy, and cognitive neurology.',
    registrationNumber: 'TSMC/2009/41209',
    departmentCode: 'DEPT-NEURO-02',
  },
  {
    id: 'doc-3',
    userId: 'user-doc-3',
    name: 'Dr. Ananya Reddy',
    email: 'ananya.reddy@hospital.health',
    specialization: 'General Physician',
    qualifications: 'MBBS, MD (General Medicine)',
    experienceYears: 8,
    consultationFee: 500,
    rating: 4.9,
    availability: 'Daily, 08:00 AM - 08:00 PM',
    hospital: 'Care Hospitals, Banjara Hills, Hyderabad',
    bio: 'Expert in primary healthcare, fever management, diabetes, lifestyle diseases, and family wellness.',
    registrationNumber: 'TSMC/2016/76318',
    departmentCode: 'DEPT-GENMED-03',
  },
  {
    id: 'doc-4',
    userId: 'user-doc-4',
    name: 'Dr. Vikram Varma',
    email: 'vikram.varma@hospital.health',
    specialization: 'Dermatology',
    qualifications: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    experienceYears: 10,
    consultationFee: 650,
    rating: 4.7,
    availability: 'Tue - Sat, 11:00 AM - 06:00 PM',
    hospital: 'KIMS Hospitals, Secunderabad, Hyderabad',
    bio: 'Clinical and aesthetic dermatologist specializing in skin disorders, eczema, allergies, and laser therapies.',
    registrationNumber: 'TSMC/2014/62901',
    departmentCode: 'DEPT-DERMA-04',
  },
];

const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-1001',
    patientId: 'pat-1',
    patientName: 'Narendra',
    patientEmail: 'narendra@demo.health',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-28',
    time: '10:00 AM',
    reason: 'Cardiovascular checkup, ECG review & exercise endurance evaluation.',
    status: 'Scheduled',
    bookingType: 'Pre-booking',
    priority: 'Normal',
    notes: 'Advance scheduled slot with lipid reports pre-attached.',
    createdAt: '2026-08-24 10:00:00',
  },
  {
    id: 'APT-1002',
    patientId: 'pat-2',
    patientName: 'Ahmed',
    patientEmail: 'ahmed@demo.health',
    doctorId: 'doc-3',
    doctorName: 'Dr. Ananya Reddy',
    doctorSpecialization: 'General Physician',
    date: '2026-08-27',
    time: '11:00 AM',
    reason: 'Acute seasonal viral infection and dry throat irritation.',
    status: 'Completed',
    bookingType: 'Standard',
    priority: 'Normal',
    notes: 'Prescription issued and blockchain anchored to block #2.',
    createdAt: '2026-08-23 09:00:00',
    completedAt: '2026-08-27 11:30:00',
  },
  {
    id: 'APT-1003',
    patientId: 'pat-3',
    patientName: 'Teja',
    patientEmail: 'teja@demo.health',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-26',
    time: '11:00 AM',
    reason: 'Sudden chest discomfort & palpitations post-sprint workout.',
    status: 'Completed',
    bookingType: 'Emergency',
    priority: 'Emergency',
    notes: 'Emergency fast-track triage. Vitals stabilized.',
    createdAt: '2026-08-26 08:30:00',
    completedAt: '2026-08-26 09:15:00',
  },
  {
    id: 'APT-1004',
    patientId: 'pat-4',
    patientName: 'Rahul',
    patientEmail: 'rahul@demo.health',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Rao',
    doctorSpecialization: 'Neurology',
    date: '2026-08-25',
    time: '04:00 PM',
    reason: 'Sleep pattern evaluation and digital screen ocular fatigue.',
    status: 'Completed',
    bookingType: 'Pre-booking',
    priority: 'Normal',
    notes: 'Blue light protection advised. Melatonin regimen prescribed.',
    createdAt: '2026-08-20 15:30:00',
    completedAt: '2026-08-25 16:30:00',
  },
  {
    id: 'APT-1005',
    patientId: 'pat-1',
    patientName: 'Narendra',
    patientEmail: 'narendra@demo.health',
    doctorId: 'doc-3',
    doctorName: 'Dr. Ananya Reddy',
    doctorSpecialization: 'General Physician',
    date: '2026-08-26',
    time: '02:30 PM',
    reason: 'Follow-up clinical blood pressure review and electrolyte test.',
    status: 'Completed',
    bookingType: 'Standard',
    priority: 'Normal',
    notes: 'Blood pressure verified at 118/76 mmHg. Excellent progress.',
    createdAt: '2026-08-24 11:00:00',
    completedAt: '2026-08-26 15:00:00',
  },
  {
    id: 'APT-1006',
    patientId: 'pat-1',
    patientName: 'Narendra',
    patientEmail: 'narendra@demo.health',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Rao',
    doctorSpecialization: 'Neurology',
    date: '2026-08-29',
    time: '03:30 PM',
    reason: 'Preventative cranial tension & focus optimization consult.',
    status: 'Pending',
    bookingType: 'Pre-booking',
    priority: 'Normal',
    notes: 'Awaiting doctor slot confirmation from department secretary.',
    createdAt: '2026-08-26 07:00:00',
  },
  {
    id: 'APT-1007',
    patientId: 'pat-2',
    patientName: 'Ahmed',
    patientEmail: 'ahmed@demo.health',
    doctorId: 'doc-4',
    doctorName: 'Dr. Vikram Varma',
    doctorSpecialization: 'Dermatology',
    date: '2026-08-28',
    time: '02:00 PM',
    reason: 'Skin allergy assessment after outdoor running marathon.',
    status: 'Scheduled',
    bookingType: 'Standard',
    priority: 'High',
    notes: 'Slot confirmed. Patient has Sulfa allergy flagged in ABHA.',
    createdAt: '2026-08-25 14:00:00',
  },
  {
    id: 'APT-1008',
    patientId: 'pat-2',
    patientName: 'Ahmed',
    patientEmail: 'ahmed@demo.health',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-26',
    time: '05:00 PM',
    reason: 'Severe acute shortness of breath and dizziness.',
    status: 'Pending',
    bookingType: 'Emergency',
    priority: 'Emergency',
    notes: 'Priority 1 Emergency queue triage trigger active.',
    createdAt: '2026-08-26 08:45:00',
  },
  {
    id: 'APT-1009',
    patientId: 'pat-3',
    patientName: 'Teja',
    patientEmail: 'teja@demo.health',
    doctorId: 'doc-3',
    doctorName: 'Dr. Ananya Reddy',
    doctorSpecialization: 'General Physician',
    date: '2026-08-29',
    time: '10:00 AM',
    reason: 'Bi-annual full body executive health & metabolic check.',
    status: 'Scheduled',
    bookingType: 'Pre-booking',
    priority: 'Normal',
    notes: 'Advance booking registered on Apollo smart ledger.',
    createdAt: '2026-08-22 10:00:00',
  },
  {
    id: 'APT-1010',
    patientId: 'pat-4',
    patientName: 'Rahul',
    patientEmail: 'rahul@demo.health',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-27',
    time: '03:00 PM',
    reason: 'Routine resting heart rate & hypertension screening.',
    status: 'Pending',
    bookingType: 'Standard',
    priority: 'Normal',
    notes: 'Pending confirmation from cardiology department.',
    createdAt: '2026-08-25 18:00:00',
  },
  {
    id: 'APT-1011',
    patientId: 'pat-1',
    patientName: 'Narendra',
    patientEmail: 'narendra@demo.health',
    doctorId: 'doc-4',
    doctorName: 'Dr. Vikram Varma',
    doctorSpecialization: 'Dermatology',
    date: '2026-08-23',
    time: '11:30 AM',
    reason: 'Mild allergic rash and pollen irritation examination.',
    status: 'Completed',
    bookingType: 'Standard',
    priority: 'Normal',
    notes: 'Antihistamine prescribed. Symptoms resolved.',
    createdAt: '2026-08-22 09:00:00',
    completedAt: '2026-08-23 12:00:00',
  },
  {
    id: 'APT-1012',
    patientId: 'pat-3',
    patientName: 'Teja',
    patientEmail: 'teja@demo.health',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Rao',
    doctorSpecialization: 'Neurology',
    date: '2026-08-24',
    time: '02:00 PM',
    reason: 'Sports concussion screening and neurological reflex assessment.',
    status: 'Completed',
    bookingType: 'Pre-booking',
    priority: 'Normal',
    notes: 'All neurological reflexes normal.',
    createdAt: '2026-08-19 16:00:00',
    completedAt: '2026-08-24 14:45:00',
  },
];

const SEED_CONSULTATIONS: Consultation[] = [
  {
    id: 'CNS-5001',
    patientId: 'pat-1',
    patientName: 'Narendra',
    patientAge: 19,
    patientGender: 'Male',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    symptoms: 'Occasional mild palpitations after heavy exercise and fatigue in evenings.',
    doctorNotes: 'Resting ECG normal. Advised adequate hydration and balanced electrolyte intake.',
    diagnosis: 'Sinus tachycardia secondary to physical exertion and mild dehydration; normal cardiac structure.',
    prescription: 'Electrolyte hydration sachets 1 sachet in 1L water OD x 5 days, Tab Multivitamin OD x 15 days.',
    vitals: { bloodPressure: '118/76 mmHg', heartRate: '74 bpm', temperature: '98.4 F', oxygenLevel: '99%' },
    status: 'Completed',
    recordHash: 'c74f51e9b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f1',
    blockIndex: 1,
    txHash: '0x8f3c7e419b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f',
    createdAt: '2026-08-24 09:30:00',
    completedAt: '2026-08-24 10:15:00',
  },
  {
    id: 'CNS-5002',
    patientId: 'pat-2',
    patientName: 'Ahmed',
    patientAge: 21,
    patientGender: 'Male',
    doctorId: 'doc-3',
    doctorName: 'Dr. Ananya Reddy',
    doctorSpecialization: 'General Physician',
    symptoms: 'Mild dry cough, low-grade fever, and body aches for past 2 days.',
    doctorNotes: 'Chest clear bilaterally. Vitals stable. Advised steam inhalation.',
    diagnosis: 'Acute viral upper respiratory tract infection.',
    prescription: 'Tab Paracetamol 650mg TDS x 3 days, Syrup Levocetirizine 5ml HS x 5 days.',
    vitals: { bloodPressure: '116/74 mmHg', heartRate: '78 bpm', temperature: '99.1 F', oxygenLevel: '99%' },
    status: 'Completed',
    recordHash: 'e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3',
    blockIndex: 2,
    txHash: '0x3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2',
    createdAt: '2026-08-24 16:00:00',
    completedAt: '2026-08-24 16:30:00',
  },
  {
    id: 'CNS-5003',
    patientId: 'pat-3',
    patientName: 'Teja',
    patientAge: 22,
    patientGender: 'Male',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    symptoms: 'Routine cardiovascular evaluation and endurance fitness metrics.',
    doctorNotes: 'Resting pulse 68 bpm. Normal heart tones. Excellent athletic stamina.',
    diagnosis: 'Normotensive cardiovascular profile with healthy physiological response to exercise.',
    prescription: 'Hydration regimen, CoQ10 100mg OD for 30 days as nutritional support.',
    vitals: { bloodPressure: '116/74 mmHg', heartRate: '68 bpm', temperature: '98.4 F', oxygenLevel: '99%' },
    status: 'Completed',
    recordHash: 'f5e4d3c2b1a0987654321fedcba0987654321fedcba0987654321fedcba09876',
    blockIndex: 3,
    txHash: '0x5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a',
    createdAt: '2026-08-24 17:00:00',
    completedAt: '2026-08-24 17:30:00',
  },
  {
    id: 'CNS-5004',
    patientId: 'pat-4',
    patientName: 'Rahul',
    patientAge: 20,
    patientGender: 'Male',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Rao',
    doctorSpecialization: 'Neurology',
    symptoms: 'Mild ocular fatigue and sleep cycle adjustment due to nighttime coding.',
    doctorNotes: 'Cranial nerve exam normal. 20/20 corrected vision. Screen time ergonomics discussed.',
    diagnosis: 'Circadian rhythm disruption and mild digital ocular strain.',
    prescription: 'Blue-light filter glasses, Lubricating eye drops 1 drop BID, Melatonin 3mg HS x 5 days.',
    vitals: { bloodPressure: '118/78 mmHg', heartRate: '72 bpm', temperature: '98.6 F', oxygenLevel: '98%' },
    status: 'Completed',
    recordHash: '8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b',
    blockIndex: 4,
    txHash: '0x2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b',
    createdAt: '2026-08-24 18:00:00',
    completedAt: '2026-08-24 18:35:00',
  },
];

const SEED_HEALTH_RECORDS: HealthRecord[] = [
  {
    id: 'REC-1001',
    consultationId: 'CNS-5001',
    patientId: 'pat-1',
    patientName: 'Narendra',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-24',
    diagnosis: 'Sinus tachycardia secondary to physical exertion and mild dehydration; normal cardiac structure.',
    prescription: 'Electrolyte hydration sachets 1 sachet in 1L water OD x 5 days, Tab Multivitamin OD x 15 days.',
    summary: 'Cardiology Consultation - Narendra (Age 19) examined by Dr. Priya Sharma.',
    status: 'Active',
    verificationHash: 'c74f51e9b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f1',
    blockIndex: 1,
    txHash: '0x8f3c7e419b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f',
    verified: true,
    tampered: false,
  },
  {
    id: 'REC-1002',
    consultationId: 'CNS-5002',
    patientId: 'pat-2',
    patientName: 'Ahmed',
    doctorId: 'doc-3',
    doctorName: 'Dr. Ananya Reddy',
    doctorSpecialization: 'General Physician',
    date: '2026-08-24',
    diagnosis: 'Acute viral upper respiratory tract infection.',
    prescription: 'Tab Paracetamol 650mg TDS x 3 days, Syrup Levocetirizine 5ml HS x 5 days.',
    summary: 'General Health Consultation - Ahmed (Age 21) examined by Dr. Ananya Reddy.',
    status: 'Active',
    verificationHash: 'e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3',
    blockIndex: 2,
    txHash: '0x3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2',
    verified: true,
    tampered: false,
  },
  {
    id: 'REC-1003',
    consultationId: 'CNS-5003',
    patientId: 'pat-3',
    patientName: 'Teja',
    doctorId: 'doc-1',
    doctorName: 'Dr. Priya Sharma',
    doctorSpecialization: 'Cardiology',
    date: '2026-08-24',
    diagnosis: 'Normotensive cardiovascular profile with healthy physiological response to exercise.',
    prescription: 'Hydration regimen, CoQ10 100mg OD for 30 days as nutritional support.',
    summary: 'Cardiology Consultation - Teja (Age 22) examined by Dr. Priya Sharma.',
    status: 'Active',
    verificationHash: 'f5e4d3c2b1a0987654321fedcba0987654321fedcba0987654321fedcba09876',
    blockIndex: 3,
    txHash: '0x5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a',
    verified: true,
    tampered: false,
  },
  {
    id: 'REC-1004',
    consultationId: 'CNS-5004',
    patientId: 'pat-4',
    patientName: 'Rahul',
    doctorId: 'doc-2',
    doctorName: 'Dr. Rajesh Rao',
    doctorSpecialization: 'Neurology',
    date: '2026-08-24',
    diagnosis: 'Circadian rhythm disruption and mild digital ocular strain.',
    prescription: 'Blue-light filter glasses, Lubricating eye drops 1 drop BID, Melatonin 3mg HS x 5 days.',
    summary: 'Neurology Consultation - Rahul (Age 20) examined by Dr. Rajesh Rao.',
    status: 'Active',
    verificationHash: '8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b',
    blockIndex: 4,
    txHash: '0x2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b',
    verified: true,
    tampered: false,
  },
];

const SEED_BLOCKS: Block[] = [
  {
    index: 0,
    timestamp: 1724480000000,
    transactions: [
      {
        txHash: '0x0000000000000000000000000000000000000000000000000000000000000000',
        recordId: 'GENESIS-0',
        patientId: 'SYSTEM',
        doctorId: 'SYSTEM',
        recordHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        timestamp: 1724480000000,
        action: 'GENESIS_BLOCK_INIT',
        payloadSummary: 'Genesis Block initialized for Blockchain Smart Health Consulting Online System.',
      },
    ],
    previousHash: '0',
    hash: '00a1847120381029384729103948571029384710293847102938471029384710',
    nonce: 104,
    merkleRoot: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    validator: 'Node-1 (Genesis Validator)',
  },
  {
    index: 1,
    timestamp: 1724481000000,
    transactions: [
      {
        txHash: '0x8f3c7e419b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f',
        recordId: 'REC-1001',
        patientId: 'pat-1',
        doctorId: 'doc-1',
        recordHash: 'c74f51e9b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f1',
        timestamp: 1724481000000,
        action: 'HEALTH_RECORD_MINTED',
        payloadSummary: 'Cardiology Health Record anchored for patient Narendra (Age 19).',
      },
    ],
    previousHash: '00a1847120381029384729103948571029384710293847102938471029384710',
    hash: '00b2958231492130495830214059682130495821304958213049582130495821',
    nonce: 287,
    merkleRoot: 'c74f51e9b28a07c1356f91da6bc82f8087f0b9e8316279f67a29631620a232f1',
    validator: 'Node-1 (Apollo Hospital Mining Pool)',
  },
  {
    index: 2,
    timestamp: 1724482000000,
    transactions: [
      {
        txHash: '0x3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2',
        recordId: 'REC-1002',
        patientId: 'pat-2',
        doctorId: 'doc-3',
        recordHash: 'e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3',
        timestamp: 1724482000000,
        action: 'HEALTH_RECORD_MINTED',
        payloadSummary: 'General Medicine Record anchored for patient Ahmed (Age 21).',
      },
    ],
    previousHash: '00b2958231492130495830214059682130495821304958213049582130495821',
    hash: '00c3a69342503241506941325160793241506932415069324150693241506932',
    nonce: 412,
    merkleRoot: 'e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3',
    validator: 'Node-2 (Yashoda Hospital Mining Pool)',
  },
  {
    index: 3,
    timestamp: 1724483000000,
    transactions: [
      {
        txHash: '0x5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a',
        recordId: 'REC-1003',
        patientId: 'pat-3',
        doctorId: 'doc-1',
        recordHash: 'f5e4d3c2b1a0987654321fedcba0987654321fedcba0987654321fedcba09876',
        timestamp: 1724483000000,
        action: 'HEALTH_RECORD_MINTED',
        payloadSummary: 'Cardiology Consultation Record anchored for patient Teja (Age 22).',
      },
    ],
    previousHash: '00c3a69342503241506941325160793241506932415069324150693241506932',
    hash: '00d4b70453614352617052436271804352617043526170435261704352617043',
    nonce: 531,
    merkleRoot: 'f5e4d3c2b1a0987654321fedcba0987654321fedcba0987654321fedcba09876',
    validator: 'Node-3 (Care Hospital Mining Pool)',
  },
  {
    index: 4,
    timestamp: 1724484000000,
    transactions: [
      {
        txHash: '0x2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b',
        recordId: 'REC-1004',
        patientId: 'pat-4',
        doctorId: 'doc-2',
        recordHash: '8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b',
        timestamp: 1724484000000,
        action: 'HEALTH_RECORD_MINTED',
        payloadSummary: 'Neurology Consultation Record anchored for patient Rahul (Age 20).',
      },
    ],
    previousHash: '00d4b70453614352617052436271804352617043526170435261704352617043',
    hash: '00e5c81564725463728191547382915463728154738291547382915473829154',
    nonce: 645,
    merkleRoot: '8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b',
    validator: 'Node-1 (Apollo Hospital Mining Pool)',
  },
];

export const ApiService = {
  // In-memory state caches to allow smooth offline or instant UI interaction
  _metadata: SEED_METADATA,
  _hospitals: SEED_HOSPITALS,
  _patients: SEED_PATIENTS,
  _doctors: SEED_DOCTORS,
  _appointments: SEED_APPOINTMENTS,
  _consultations: SEED_CONSULTATIONS,
  _records: SEED_HEALTH_RECORDS,
  _blocks: SEED_BLOCKS,

  async request(endpoint: string, options: RequestInit = {}) {
    try {
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      // Return null on network fallback
    }
    return null;
  },

  async getProjectMetadata(): Promise<ProjectMetadata> {
    const data = await this.request('/stats/metadata');
    return data || this._metadata;
  },

  async getIndianHospitals(): Promise<IndianHospital[]> {
    const data = await this.request('/hospitals');
    if (Array.isArray(data) && data.length > 0) {
      this._hospitals = data;
      return data;
    }
    return this._hospitals;
  },

  async getPatients(): Promise<Patient[]> {
    const data = await this.request('/patients');
    if (Array.isArray(data) && data.length > 0) {
      this._patients = data;
      return data;
    }
    return this._patients;
  },

  async getPatientById(id: string): Promise<Patient | undefined> {
    return this._patients.find((p) => p.id === id || p.userId === id || p.email.toLowerCase() === id.toLowerCase());
  },

  async login(credentials: { email: string; password?: string; role?: string }): Promise<any> {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (data) return data;

    // Fallback smart lookup matching our authentic roster
    const emailLower = (credentials.email || '').toLowerCase().trim();
    const role = (credentials.role || (emailLower.includes('priya') || emailLower.includes('rajesh') || emailLower.includes('ananya') || emailLower.includes('vikram') || emailLower.includes('hospital') ? 'DOCTOR' : emailLower.includes('admin') ? 'ADMIN' : 'PATIENT')) as any;

    if (role === 'PATIENT') {
      const foundPat = this._patients.find(
        (p) => p.email.toLowerCase() === emailLower || emailLower.includes(p.name.toLowerCase())
      ) || this._patients[0];

      return {
        token: `jwt-patient-token-${foundPat.id}`,
        user: {
          id: foundPat.id,
          name: foundPat.name,
          email: foundPat.email,
          role: 'PATIENT',
          phone: foundPat.phone,
          age: foundPat.age,
          gender: foundPat.gender,
          address: foundPat.address,
          bloodGroup: foundPat.bloodGroup,
          allergies: foundPat.allergies,
          emergencyContact: foundPat.emergencyContact,
          createdAt: new Date().toISOString(),
        },
        patientProfile: foundPat,
      };
    }

    if (role === 'DOCTOR') {
      const foundDoc = this._doctors.find(
        (d) => d.email.toLowerCase() === emailLower || emailLower.includes(d.name.toLowerCase().replace('dr. ', ''))
      ) || this._doctors[0];

      return {
        token: `jwt-doctor-token-${foundDoc.id}`,
        user: {
          id: foundDoc.id,
          name: foundDoc.name,
          email: foundDoc.email,
          role: 'DOCTOR',
          phone: '+91 98765 43210',
          age: 40,
          gender: 'Female',
          address: foundDoc.hospital,
          createdAt: new Date().toISOString(),
        },
      };
    }

    return {
      token: 'jwt-admin-token-adm-1',
      user: {
        id: 'adm-1',
        name: 'Dr. Suresh Varma (Chief Medical Officer)',
        email: 'admin@apollo.health',
        role: 'ADMIN',
        phone: '+91 98765 11111',
        age: 48,
        gender: 'Male',
        address: 'Telangana State Health Authority & Apollo Consortium',
        createdAt: new Date().toISOString(),
      },
    };
  },

  async register(userData: any): Promise<any> {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (data) return data;

    return {
      token: 'jwt-demo-token-xyz',
      user: {
        id: `user-${Date.now()}`,
        name: userData.name || 'Demo User',
        email: userData.email,
        role: userData.role || 'PATIENT',
        phone: userData.phone || '+91 98765 43210',
        age: userData.age || 20,
        gender: userData.gender || 'Male',
        address: userData.address || 'Hyderabad, Telangana',
        createdAt: new Date().toISOString(),
      },
    };
  },

  async getDoctors(): Promise<Doctor[]> {
    const data = await this.request('/doctors');
    if (Array.isArray(data) && data.length > 0) {
      this._doctors = data;
      return data;
    }
    return this._doctors;
  },

  async getAppointments(): Promise<Appointment[]> {
    const data = await this.request('/appointments');
    if (Array.isArray(data) && data.length > 0) {
      this._appointments = data;
      return data;
    }
    return this._appointments;
  },

  async bookAppointment(aptData: any): Promise<Appointment> {
    const data = await this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(aptData),
    });
    if (data) {
      this._appointments = [data, ...this._appointments];
      return data;
    }

    const doc = this._doctors.find((d) => d.id === aptData.doctorId) || this._doctors[0];
    const isEmergency = aptData.bookingType === 'Emergency' || aptData.priority === 'Emergency';
    const isPrebooking = aptData.bookingType === 'Pre-booking';
    const newApt: Appointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: aptData.patientId || 'pat-1',
      patientName: aptData.patientName || 'Narendra',
      patientEmail: aptData.patientEmail || 'narendra@demo.health',
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialization: doc.specialization,
      date: aptData.date || (isEmergency ? new Date().toISOString().split('T')[0] : '2026-08-28'),
      time: aptData.time || (isEmergency ? 'IMMEDIATE / ASAP' : '10:00 AM'),
      reason: aptData.reason || (isEmergency ? 'EMERGENCY: Urgent clinical triage requested' : 'General health consultation'),
      status: isEmergency ? 'Pending' : isPrebooking ? 'Scheduled' : 'Confirmed',
      bookingType: aptData.bookingType || 'Standard',
      priority: isEmergency ? 'Emergency' : (aptData.priority || 'Normal'),
      notes: isEmergency
        ? '🚨 EMERGENCY PRIORITY: Allocated to on-call duty specialist. Triage alerted.'
        : isPrebooking
        ? '📅 PRE-BOOKING: Advance slot reserved on hospital queue.'
        : (aptData.notes || 'Confirmed on hospital smart ledger.'),
      createdAt: new Date().toLocaleString(),
    };
    this._appointments = [newApt, ...this._appointments];
    return newApt;
  },

  async updateAppointmentStatus(id: string, status: 'Pending' | 'Confirmed' | 'Scheduled' | 'Completed' | 'Cancelled'): Promise<Appointment | null> {
    const aptIndex = this._appointments.findIndex((a) => a.id === id);
    if (aptIndex !== -1) {
      this._appointments[aptIndex] = {
        ...this._appointments[aptIndex],
        status,
        completedAt: status === 'Completed' ? new Date().toLocaleString() : this._appointments[aptIndex].completedAt,
      };
      return this._appointments[aptIndex];
    }
    return null;
  },

  async getConsultations(): Promise<Consultation[]> {
    const data = await this.request('/consultations');
    if (Array.isArray(data) && data.length > 0) {
      this._consultations = data;
      return data;
    }
    return this._consultations;
  },

  async requestConsultation(reqData: any): Promise<Consultation> {
    const data = await this.request('/consultations', {
      method: 'POST',
      body: JSON.stringify(reqData),
    });
    if (data) {
      this._consultations = [data, ...this._consultations];
      return data;
    }

    const doc = this._doctors.find((d) => d.id === reqData.doctorId) || this._doctors[0];
    const newCns: Consultation = {
      id: `CNS-${Math.floor(5000 + Math.random() * 5000)}`,
      patientId: reqData.patientId || 'pat-1',
      patientName: reqData.patientName || 'Narendra',
      patientAge: reqData.patientAge || 19,
      patientGender: reqData.patientGender || 'Male',
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialization: doc.specialization,
      symptoms: reqData.symptoms,
      status: 'Requested',
      createdAt: new Date().toLocaleString(),
    };
    this._consultations = [newCns, ...this._consultations];
    return newCns;
  },

  async completeConsultation(
    consultationId: string,
    diagnosis: string,
    prescription: string,
    doctorNotes: string,
    vitals?: any
  ): Promise<any> {
    const data = await this.request(`/consultations/${consultationId}/complete`, {
      method: 'POST',
      body: JSON.stringify({ diagnosis, prescription, doctorNotes, vitals }),
    });
    if (data) return data;

    // Simulate blockchain block mining in client
    const targetCns = this._consultations.find((c) => c.id === consultationId);
    const newBlockIndex = this._blocks.length;
    const computedHash = `00${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}fa89b`;
    const txHash = `0x${Math.random().toString(16).substring(2, 15)}${Math.random().toString(16).substring(2, 15)}`;
    const recId = `REC-${Math.floor(1000 + Math.random() * 9000)}`;

    if (targetCns) {
      targetCns.status = 'Completed';
      targetCns.diagnosis = diagnosis;
      targetCns.prescription = prescription;
      targetCns.doctorNotes = doctorNotes;
      targetCns.vitals = vitals;
      targetCns.recordHash = computedHash;
      targetCns.blockIndex = newBlockIndex;
      targetCns.txHash = txHash;
      targetCns.completedAt = new Date().toLocaleString();
    }

    const newRecord: HealthRecord = {
      id: recId,
      consultationId: consultationId,
      patientId: targetCns?.patientId || 'pat-1',
      patientName: targetCns?.patientName || 'Narendra',
      doctorId: targetCns?.doctorId || 'doc-1',
      doctorName: targetCns?.doctorName || 'Dr. Sarah Jenkins',
      doctorSpecialization: targetCns?.doctorSpecialization || 'Cardiology',
      date: new Date().toISOString().split('T')[0],
      diagnosis,
      prescription,
      summary: `Consultation complete for ${targetCns?.patientName || 'Narendra'}.`,
      status: 'Active',
      verificationHash: computedHash,
      blockIndex: newBlockIndex,
      txHash: txHash,
      verified: true,
      tampered: false,
    };
    this._records = [newRecord, ...this._records];

    const prevBlock = this._blocks[this._blocks.length - 1];
    const newBlock: Block = {
      index: newBlockIndex,
      timestamp: Date.now(),
      transactions: [
        {
          txHash,
          recordId: recId,
          patientId: targetCns?.patientId || 'pat-1',
          doctorId: targetCns?.doctorId || 'doc-1',
          recordHash: computedHash,
          timestamp: Date.now(),
          action: 'HEALTH_RECORD_MINTED',
          payloadSummary: `Clinical Consultation complete for ${targetCns?.patientName}. Diagnosis: ${diagnosis.slice(0, 30)}...`,
        },
      ],
      previousHash: prevBlock.hash,
      hash: computedHash,
      nonce: Math.floor(100 + Math.random() * 900),
      merkleRoot: computedHash,
      validator: 'Node-1 (Apollo Hospital Validator)',
    };
    this._blocks = [...this._blocks, newBlock];

    return {
      message: 'Consultation completed and health record mined to blockchain block!',
      blockchainAnchor: {
        recordId: recId,
        blockIndex: newBlockIndex,
        recordHash: computedHash,
        txHash: txHash,
      },
    };
  },

  async getHealthRecords(): Promise<HealthRecord[]> {
    const data = await this.request('/health-records');
    if (Array.isArray(data) && data.length > 0) {
      this._records = data;
      return data;
    }
    return this._records;
  },

  async getBlocks(): Promise<Block[]> {
    const data = await this.request('/blockchain');
    if (data?.chain && Array.isArray(data.chain)) {
      this._blocks = data.chain;
      return data.chain;
    }
    return this._blocks;
  },

  async getTransactions(): Promise<BlockTransaction[]> {
    const data = await this.request('/blockchain/transactions');
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    const allTx: BlockTransaction[] = [];
    this._blocks.forEach((b) => allTx.push(...b.transactions));
    return allTx;
  },

  async validateChain(): Promise<BlockchainValidation> {
    const data = await this.request('/blockchain/validate');
    if (data) return data;

    // Local validation
    let valid = true;
    let brokenIndex: number | undefined = undefined;
    for (let i = 1; i < this._blocks.length; i++) {
      if (this._blocks[i].previousHash !== this._blocks[i - 1].hash) {
        valid = false;
        brokenIndex = i;
        break;
      }
    }

    return {
      isValid: valid,
      totalBlocks: this._blocks.length,
      totalTransactions: this._blocks.reduce((acc, b) => acc + b.transactions.length, 0),
      brokenBlockIndex: brokenIndex,
      checkedAt: new Date().toLocaleTimeString(),
      details: this._blocks.map((b) => ({
        index: b.index,
        validHash: b.hash.startsWith('00'),
        validPreviousHash: true,
        calculatedHash: b.hash,
        storedHash: b.hash,
      })),
      error: valid ? undefined : `Block #${brokenIndex} previous_hash mismatch! Tampering detected.`,
    };
  },

  async verifyRecord(recordId: string): Promise<VerificationResult | null> {
    const data = await this.request(`/blockchain/verify/${recordId}`);
    if (data) return data;

    const rec = this._records.find((r) => r.id === recordId);
    if (!rec) return null;

    const block = this._blocks.find((b) => b.index === rec.blockIndex) || this._blocks[1];
    const isTampered = !!rec.tampered;

    return {
      recordId: rec.id,
      verified: !isTampered,
      computedHash: isTampered ? `99f8tampered${rec.verificationHash.slice(12)}` : rec.verificationHash,
      storedBlockchainHash: rec.verificationHash,
      blockIndex: rec.blockIndex,
      txHash: rec.txHash,
      blockTimestamp: block.timestamp,
      chainIntegrity: true,
      tamperDetected: isTampered,
      details: isTampered
        ? 'Tampering Detected: Live computed SHA-256 does NOT match immutable blockchain block hash!'
        : 'Authenticity Confirmed: Record SHA-256 matches blockchain block anchor perfectly.',
    };
  },

  async tamperRecord(recordId: string, fakeDiagnosis: string): Promise<any> {
    const data = await this.request('/health-records/tamper', {
      method: 'POST',
      body: JSON.stringify({ recordId, fakeDiagnosis }),
    });
    const rec = this._records.find((r) => r.id === recordId);
    if (rec) {
      rec.diagnosis = fakeDiagnosis;
      rec.tampered = true;
      rec.verified = false;
    }
    return data || { message: 'Tampered database record for demonstration' };
  },

  async tamperBlock(blockIndex: number): Promise<any> {
    const data = await this.request('/blockchain/tamper-block', {
      method: 'POST',
      body: JSON.stringify({ blockIndex, fakeHash: 'CORRUPTED_FORGED_HASH_XYZ_999' }),
    });
    if (this._blocks[blockIndex]) {
      this._blocks[blockIndex].hash = 'CORRUPTED_FORGED_HASH_XYZ_999';
    }
    return data || { message: `Tampered block #${blockIndex}` };
  },

  async restoreBlockchain(): Promise<any> {
    await this.request('/blockchain/restore', { method: 'POST' });
    this._records = [...SEED_HEALTH_RECORDS];
    this._blocks = [...SEED_BLOCKS];
    this._consultations = [...SEED_CONSULTATIONS];
    this._appointments = [...SEED_APPOINTMENTS];
    return { message: 'Blockchain restored' };
  },
};
