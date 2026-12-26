import { User, Doctor, Patient, IndianHospital, Appointment, Consultation, HealthRecord } from '../src/types';
import { globalBlockchain, HealthcareBlockchain } from './blockchain';

export interface DatabaseState {
  users: User[];
  doctors: Doctor[];
  patients: Patient[];
  hospitals: IndianHospital[];
  appointments: Appointment[];
  consultations: Consultation[];
  healthRecords: HealthRecord[];
}

export class SmartHealthDatabase {
  private users: User[] = [];
  private doctors: Doctor[] = [];
  private patients: Patient[] = [];
  private hospitals: IndianHospital[] = [];
  private appointments: Appointment[] = [];
  private consultations: Consultation[] = [];
  private healthRecords: HealthRecord[] = [];

  constructor() {
    this.seedDatabase();
  }

  private seedDatabase(): void {
    // 1. Seed Demo Patients (The 4 Academic Team Members)
    const seedPatientsData: Patient[] = [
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
          temperature: '98.6°F',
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
          temperature: '99.1°F',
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
          temperature: '98.4°F',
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
          temperature: '98.6°F',
          oxygenLevel: '98%',
          heightCm: 174,
          weightKg: 65,
          bmi: 21.5,
        },
      },
    ];

    seedPatientsData.forEach((p) => {
      this.users.push({
        id: p.userId,
        name: p.name,
        email: p.email,
        role: 'PATIENT',
        phone: p.phone,
        age: p.age,
        gender: p.gender,
        address: p.address,
        createdAt: '2026-08-01T09:00:00.000Z',
      });
      this.patients.push(p);
    });

    // 1b. Seed Indian Hospitals
    this.hospitals = [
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
    ];

    // 2. Seed Demo Doctors (All Indian Names)
    const seedDoctorsData = [
      {
        id: 'doc-1',
        userId: 'usr-doc-1',
        name: 'Dr. Priya Sharma, MD',
        email: 'dr.priya@smarthealth.demo',
        specialization: 'Cardiology',
        qualifications: 'MBBS, MD (Cardiology), FACC',
        experienceYears: 12,
        consultationFee: 750,
        rating: 4.9,
        availability: 'Mon - Fri, 09:00 AM - 04:00 PM',
        hospital: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
        bio: 'Specialist in preventative cardiology, hypertension management, and echocardiography.',
        registrationNumber: 'TSMC/2012/58924',
        departmentCode: 'DEPT-CARDIO-01',
      },
      {
        id: 'doc-2',
        userId: 'usr-doc-2',
        name: 'Dr. Rajesh Rao, MD',
        email: 'dr.rajesh@smarthealth.demo',
        specialization: 'Neurology',
        qualifications: 'MBBS, DM (Neurology), FAAN',
        experienceYears: 15,
        consultationFee: 850,
        rating: 4.8,
        availability: 'Mon - Sat, 10:00 AM - 05:00 PM',
        hospital: 'Care Hospitals, Banjara Hills, Hyderabad',
        bio: 'Senior Neurologist focusing on migraines, neuropathies, and cognitive healthcare.',
        registrationNumber: 'TSMC/2009/41209',
        departmentCode: 'DEPT-NEURO-02',
      },
      {
        id: 'doc-3',
        userId: 'usr-doc-3',
        name: 'Dr. Ananya Reddy, MBBS, MD',
        email: 'dr.ananya@smarthealth.demo',
        specialization: 'General Physician',
        qualifications: 'MBBS, MD (Internal Medicine)',
        experienceYears: 9,
        consultationFee: 500,
        rating: 4.9,
        availability: 'Mon - Sun, 08:30 AM - 06:00 PM',
        hospital: 'Yashoda Hospitals, Somajiguda, Hyderabad',
        bio: 'Comprehensive primary health diagnostics, lifestyle consultation, and chronic illness care.',
        registrationNumber: 'TSMC/2016/76318',
        departmentCode: 'DEPT-GENMED-03',
      },
      {
        id: 'doc-4',
        userId: 'usr-doc-4',
        name: 'Dr. Vikram Varma, MD',
        email: 'dr.vikram@smarthealth.demo',
        specialization: 'Dermatology',
        qualifications: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
        experienceYears: 8,
        consultationFee: 600,
        rating: 4.7,
        availability: 'Tue - Sat, 11:00 AM - 04:30 PM',
        hospital: 'KIMS Hospitals, Secunderabad, Hyderabad',
        bio: 'Clinical dermatologist specialized in eczema, psoriasis, and preventive skin health.',
        registrationNumber: 'TSMC/2014/62901',
        departmentCode: 'DEPT-DERMA-04',
      },
    ];

    seedDoctorsData.forEach((d) => {
      this.users.push({
        id: d.userId,
        name: d.name,
        email: d.email,
        role: 'DOCTOR',
        phone: '+91 91234 56789',
        age: 38,
        gender: 'Doctor',
        address: d.hospital,
        createdAt: '2026-08-01T09:00:00.000Z',
      });
      this.doctors.push(d);
    });

    // 3. Seed Admin
    this.users.push({
      id: 'usr-admin-1',
      name: 'System Administrator',
      email: 'admin.demo@example.com',
      role: 'ADMIN',
      phone: '+91 90000 00000',
      age: 30,
      gender: 'Admin',
      address: 'Smart Health Blockchain Node HQ, Hyderabad',
      createdAt: '2026-08-01T09:00:00.000Z',
    });

    // 4. Seed Initial Appointments
    this.appointments.push(
      {
        id: 'apt-101',
        patientId: 'pat-1',
        patientName: 'Narendra',
        patientEmail: 'narendra.demo@example.com',
        doctorId: 'doc-1',
        doctorName: 'Dr. Priya Sharma, MD',
        doctorSpecialization: 'Cardiology',
        date: '2026-08-20',
        time: '10:00 AM',
        reason: 'Routine cardiovascular checkup and mild shortness of breath during sprint workouts.',
        status: 'Completed',
        bookingType: 'Standard',
        priority: 'Normal',
        notes: 'Consultation concluded and health record cryptographically anchored to blockchain.',
        createdAt: '2026-08-18T10:00:00.000Z',
        completedAt: '2026-08-20T10:45:00.000Z',
      },
      {
        id: 'apt-102',
        patientId: 'pat-2',
        patientName: 'Ahmed',
        patientEmail: 'ahmed.demo@example.com',
        doctorId: 'doc-3',
        doctorName: 'Dr. Ananya Reddy, MBBS, MD',
        doctorSpecialization: 'General Physician',
        date: '2026-08-26',
        time: '11:30 AM',
        reason: 'Annual sports fitness clearance and general wellness check.',
        status: 'Confirmed',
        bookingType: 'Pre-booking',
        priority: 'Normal',
        notes: 'Upcoming appointment scheduled on Apollo ledger.',
        createdAt: '2026-08-20T09:00:00.000Z',
      },
      {
        id: 'apt-103',
        patientId: 'pat-3',
        patientName: 'Teja',
        patientEmail: 'teja.demo@example.com',
        doctorId: 'doc-1',
        doctorName: 'Dr. Priya Sharma, MD',
        doctorSpecialization: 'Cardiology',
        date: '2026-08-28',
        time: '11:00 AM',
        reason: 'Post-gym blood pressure monitoring and cardio fitness assessment.',
        status: 'Scheduled',
        bookingType: 'Pre-booking',
        priority: 'Normal',
        notes: 'Advised fasting lipid panel prior to appointment.',
        createdAt: '2026-08-22T06:15:00.000Z',
      },
      {
        id: 'apt-104',
        patientId: 'pat-4',
        patientName: 'Rahul',
        patientEmail: 'rahul.demo@example.com',
        doctorId: 'doc-2',
        doctorName: 'Dr. Rajesh Rao, MD',
        doctorSpecialization: 'Neurology',
        date: '2026-08-29',
        time: '04:00 PM',
        reason: 'Sleep pattern evaluation and morning eye strain checkup.',
        status: 'Pending',
        bookingType: 'Standard',
        priority: 'Normal',
        notes: 'Initial neurological screening scheduled.',
        createdAt: '2026-08-25T06:30:00.000Z',
      },
      {
        id: 'apt-105',
        patientId: 'pat-1',
        patientName: 'Narendra',
        patientEmail: 'narendra.demo@example.com',
        doctorId: 'doc-3',
        doctorName: 'Dr. Ananya Reddy, MBBS, MD',
        doctorSpecialization: 'General Physician',
        date: '2026-08-25',
        time: '02:00 PM',
        reason: 'Follow-up consultation for seasonal rhinitis.',
        status: 'Completed',
        bookingType: 'Standard',
        priority: 'Normal',
        notes: 'Follow-up completed. Recovery satisfactory.',
        createdAt: '2026-08-23T08:00:00.000Z',
        completedAt: '2026-08-25T14:30:00.000Z',
      },
      {
        id: 'apt-106',
        patientId: 'pat-2',
        patientName: 'Ahmed',
        patientEmail: 'ahmed.demo@example.com',
        doctorId: 'doc-1',
        doctorName: 'Dr. Priya Sharma, MD',
        doctorSpecialization: 'Cardiology',
        date: '2026-08-26',
        time: '04:30 PM',
        reason: 'Emergency acute tachycardia and dizziness.',
        status: 'Pending',
        bookingType: 'Emergency',
        priority: 'Emergency',
        notes: 'Immediate triage protocol activated.',
        createdAt: '2026-08-26T08:00:00.000Z',
      }
    );

    // 5. Seed Consultations & Health Records with Real Blockchain Mining!
    const seedConsultations = [
      {
        id: 'cns-501',
        appointmentId: 'apt-101',
        patientId: 'pat-1',
        patientName: 'Narendra',
        patientAge: 19,
        patientGender: 'Male',
        doctorId: 'doc-1',
        doctorName: 'Dr. Priya Sharma, MD',
        doctorSpecialization: 'Cardiology',
        symptoms: 'Mild chest tightness after high intensity football training, normal resting pulse.',
        doctorNotes: 'Normal S1/S2 heart sounds. ECG shows normal sinus rhythm. Advised hydration and moderate pacing.',
        diagnosis: 'Exercise-induced sinus tachycardia; no structural cardiac abnormality found.',
        prescription: 'Oral Electrolyte Rehydration Sol x 3 days, Tab Magnesium Glycinate 200mg OD at night for 2 weeks.',
        vitals: {
          bloodPressure: '118/76 mmHg',
          heartRate: '72 bpm',
          temperature: '98.4 F',
          oxygenLevel: '99%',
        },
        status: 'Completed' as const,
        createdAt: '2026-08-20T10:15:00.000Z',
        completedAt: '2026-08-20T10:45:00.000Z',
      },
      {
        id: 'cns-502',
        appointmentId: 'apt-102',
        patientId: 'pat-2',
        patientName: 'Ahmed',
        patientAge: 21,
        patientGender: 'Male',
        doctorId: 'doc-3',
        doctorName: 'Dr. Ananya Reddy, MBBS, MD',
        doctorSpecialization: 'General Physician',
        symptoms: 'Annual sports fitness medical clearance and blood lipid profile review.',
        doctorNotes: 'Excellent athletic conditioning. Resting HR 58 bpm. Lung capacity optimal.',
        diagnosis: 'Medically fit for university sports and athletics.',
        prescription: 'No pharmaceutical medication required. Continue high protein balanced diet.',
        vitals: {
          bloodPressure: '112/74 mmHg',
          heartRate: '58 bpm',
          temperature: '98.2 F',
          oxygenLevel: '100%',
        },
        status: 'Completed' as const,
        createdAt: '2026-08-23T11:00:00.000Z',
        completedAt: '2026-08-23T11:30:00.000Z',
      },
      {
        id: 'cns-503',
        appointmentId: 'apt-103',
        patientId: 'pat-3',
        patientName: 'Teja',
        patientAge: 22,
        patientGender: 'Male',
        doctorId: 'doc-1',
        doctorName: 'Dr. Priya Sharma, MD',
        doctorSpecialization: 'Cardiology',
        symptoms: 'Routine cardiovascular evaluation and endurance fitness metrics.',
        doctorNotes: 'Resting pulse 68 bpm. Normal heart tones. Excellent athletic stamina.',
        diagnosis: 'Normotensive cardiovascular profile with healthy physiological response to exercise.',
        prescription: 'Balanced hydration regimen, CoQ10 100mg OD for 30 days as nutritional support.',
        vitals: {
          bloodPressure: '116/74 mmHg',
          heartRate: '68 bpm',
          temperature: '98.4 F',
          oxygenLevel: '99%',
        },
        status: 'Completed' as const,
        createdAt: '2026-08-24T09:15:00.000Z',
        completedAt: '2026-08-24T09:45:00.000Z',
      },
      {
        id: 'cns-504',
        appointmentId: 'apt-104',
        patientId: 'pat-4',
        patientName: 'Rahul',
        patientAge: 20,
        patientGender: 'Male',
        doctorId: 'doc-2',
        doctorName: 'Dr. Rajesh Rao, MD',
        doctorSpecialization: 'Neurology',
        symptoms: 'Mild ocular fatigue and sleep cycle adjustment due to nighttime coding.',
        doctorNotes: 'Cranial nerve exam normal. 20/20 corrected vision. Screen time ergonomics discussed.',
        diagnosis: 'Circadian rhythm disruption and mild digital ocular strain.',
        prescription: 'Blue-light filter glasses, Lubricating eye drops 1 drop BID, Melatonin 3mg HS x 5 days.',
        vitals: {
          bloodPressure: '118/78 mmHg',
          heartRate: '72 bpm',
          temperature: '98.6 F',
          oxygenLevel: '98%',
        },
        status: 'Completed' as const,
        createdAt: '2026-08-24T15:00:00.000Z',
        completedAt: '2026-08-24T15:35:00.000Z',
      }
    ];

    seedConsultations.forEach((c, idx) => {
      const recId = `REC-${idx + 1001}`;
      const recordSummary = `${c.diagnosis} | Prescribed: ${c.prescription}`;
      
      const recordData = {
        id: recId,
        consultationId: c.id,
        patientId: c.patientId,
        doctorId: c.doctorId,
        date: c.completedAt?.split('T')[0] || '2026-08-20',
        diagnosis: c.diagnosis,
        prescription: c.prescription,
        summary: recordSummary,
      };

      // 1. Calculate cryptographic SHA-256 hash of health record
      const recordHash = HealthcareBlockchain.hashHealthRecord(recordData);

      // 2. Mine block and commit transaction to the blockchain
      const { block, transaction } = globalBlockchain.mineRecord(
        recId,
        c.patientId,
        c.doctorId,
        recordHash,
        `Consultation Record for ${c.patientName} (${c.doctorSpecialization})`
      );

      // 3. Store Consultation with blockchain block link
      this.consultations.push({
        ...c,
        recordHash,
        blockIndex: block.index,
        txHash: transaction.txHash,
      });

      // 4. Store HealthRecord in DB with immutable blockchain verification hash
      this.healthRecords.push({
        id: recId,
        consultationId: c.id,
        patientId: c.patientId,
        patientName: c.patientName,
        doctorId: c.doctorId,
        doctorName: c.doctorName,
        doctorSpecialization: c.doctorSpecialization,
        date: recordData.date,
        diagnosis: c.diagnosis,
        prescription: c.prescription,
        vitals: c.vitals,
        summary: recordSummary,
        status: 'Active',
        verificationHash: recordHash,
        blockIndex: block.index,
        txHash: transaction.txHash,
        verified: true,
      });
    });
  }

  // User Operations
  public getUsers(): User[] {
    return this.users;
  }

  public getUserByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public getUserById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  public createUser(userData: Omit<User, 'id' | 'createdAt'>): User {
    const id = `usr-${Date.now()}`;
    const newUser: User = {
      ...userData,
      id,
      createdAt: new Date().toISOString(),
    };
    this.users.push(newUser);

    if (newUser.role === 'PATIENT') {
      this.patients.push({
        id: `pat-${Date.now()}`,
        userId: newUser.id,
        name: newUser.name,
        email: newUser.email,
        age: newUser.age,
        gender: newUser.gender,
        phone: newUser.phone,
        address: newUser.address,
        bloodGroup: 'O+',
        allergies: 'None',
        emergencyContact: newUser.phone,
      });
    }

    return newUser;
  }

  // Doctor Operations
  public getDoctors(): Doctor[] {
    return this.doctors;
  }

  public getDoctorById(id: string): Doctor | undefined {
    return this.doctors.find((d) => d.id === id || d.userId === id);
  }

  public createDoctor(doctorData: Omit<Doctor, 'id'>): Doctor {
    const id = `doc-${Date.now()}`;
    const newDoc = { ...doctorData, id };
    this.doctors.push(newDoc);
    return newDoc;
  }

  // Hospital Operations
  public getHospitals(): IndianHospital[] {
    return this.hospitals;
  }

  public getHospitalById(id: string): IndianHospital | undefined {
    return this.hospitals.find((h) => h.id === id);
  }

  // Patient Operations
  public getPatients(): Patient[] {
    return this.patients;
  }

  public getPatientById(id: string): Patient | undefined {
    return this.patients.find((p) => p.id === id || p.userId === id);
  }

  public updatePatientProfile(userId: string, updates: Partial<Patient>): Patient | undefined {
    const patient = this.patients.find((p) => p.userId === userId || p.id === userId);
    if (!patient) return undefined;
    Object.assign(patient, updates);

    const user = this.users.find((u) => u.id === patient.userId);
    if (user) {
      if (updates.name) user.name = updates.name;
      if (updates.phone) user.phone = updates.phone;
      if (updates.address) user.address = updates.address;
      if (updates.age) user.age = updates.age;
      if (updates.gender) user.gender = updates.gender;
    }
    return patient;
  }

  // Appointment Operations
  public getAppointments(): Appointment[] {
    return this.appointments;
  }

  public getAppointmentsByPatient(patientId: string): Appointment[] {
    return this.appointments.filter((a) => a.patientId === patientId);
  }

  public getAppointmentsByDoctor(doctorId: string): Appointment[] {
    return this.appointments.filter((a) => a.doctorId === doctorId);
  }

  public createAppointment(data: Omit<Appointment, 'id' | 'createdAt'>): Appointment {
    const id = `apt-${Date.now()}`;
    const newApt: Appointment = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
    };
    this.appointments.unshift(newApt);
    return newApt;
  }

  public updateAppointment(id: string, updates: Partial<Appointment>): Appointment | undefined {
    const apt = this.appointments.find((a) => a.id === id);
    if (!apt) return undefined;
    Object.assign(apt, updates);
    return apt;
  }

  public deleteAppointment(id: string): boolean {
    const idx = this.appointments.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    this.appointments.splice(idx, 1);
    return true;
  }

  // Consultation Operations
  public getConsultations(): Consultation[] {
    return this.consultations;
  }

  public getConsultationById(id: string): Consultation | undefined {
    return this.consultations.find((c) => c.id === id);
  }

  public getConsultationsByPatient(patientId: string): Consultation[] {
    return this.consultations.filter((c) => c.patientId === patientId);
  }

  public getConsultationsByDoctor(doctorId: string): Consultation[] {
    return this.consultations.filter((c) => c.doctorId === doctorId);
  }

  public createConsultation(data: Omit<Consultation, 'id' | 'createdAt'>): Consultation {
    const id = `cns-${Date.now()}`;
    const newCns: Consultation = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
    };
    this.consultations.unshift(newCns);
    return newCns;
  }

  public completeConsultation(
    consultationId: string,
    diagnosis: string,
    prescription: string,
    doctorNotes: string,
    vitals?: Consultation['vitals']
  ): { consultation: Consultation; healthRecord: HealthRecord; blockIndex: number; txHash: string } {
    const cns = this.consultations.find((c) => c.id === consultationId);
    if (!cns) throw new Error('Consultation not found');

    const completedAt = new Date().toISOString();
    const dateStr = completedAt.split('T')[0];
    const recId = `REC-${Date.now()}`;
    const summary = `${diagnosis} | Prescribed: ${prescription}`;

    const recordData = {
      id: recId,
      consultationId: cns.id,
      patientId: cns.patientId,
      doctorId: cns.doctorId,
      date: dateStr,
      diagnosis: diagnosis.trim(),
      prescription: prescription.trim(),
      summary,
    };

    // 1. Calculate SHA-256
    const recordHash = HealthcareBlockchain.hashHealthRecord(recordData);

    // 2. Mine Block on the Blockchain
    const { block, transaction } = globalBlockchain.mineRecord(
      recId,
      cns.patientId,
      cns.doctorId,
      recordHash,
      `Consultation Record for ${cns.patientName} (${cns.doctorSpecialization})`
    );

    // 3. Update Consultation
    cns.status = 'Completed';
    cns.diagnosis = diagnosis;
    cns.prescription = prescription;
    cns.doctorNotes = doctorNotes;
    if (vitals) cns.vitals = vitals;
    cns.completedAt = completedAt;
    cns.recordHash = recordHash;
    cns.blockIndex = block.index;
    cns.txHash = transaction.txHash;

    // 4. Create and Save HealthRecord
    const newHealthRecord: HealthRecord = {
      id: recId,
      consultationId: cns.id,
      patientId: cns.patientId,
      patientName: cns.patientName,
      doctorId: cns.doctorId,
      doctorName: cns.doctorName,
      doctorSpecialization: cns.doctorSpecialization,
      date: dateStr,
      diagnosis,
      prescription,
      vitals: cns.vitals,
      summary,
      status: 'Active',
      verificationHash: recordHash,
      blockIndex: block.index,
      txHash: transaction.txHash,
      verified: true,
    };
    this.healthRecords.unshift(newHealthRecord);

    // Also update matching appointment if any
    if (cns.appointmentId) {
      const apt = this.appointments.find((a) => a.id === cns.appointmentId);
      if (apt) {
        apt.status = 'Completed';
        apt.notes = `Completed with Blockchain Hash: ${recordHash.slice(0, 16)}...`;
      }
    }

    return {
      consultation: cns,
      healthRecord: newHealthRecord,
      blockIndex: block.index,
      txHash: transaction.txHash,
    };
  }

  // Health Records Operations
  public getHealthRecords(): HealthRecord[] {
    return this.healthRecords;
  }

  public getHealthRecordById(id: string): HealthRecord | undefined {
    return this.healthRecords.find((r) => r.id === id);
  }

  public getHealthRecordsByPatient(patientId: string): HealthRecord[] {
    return this.healthRecords.filter((r) => r.patientId === patientId);
  }

  // Academic Demonstration: Tamper with Record in Database
  public tamperHealthRecord(recordId: string, fakeDiagnosis: string, fakePrescription: string): boolean {
    const record = this.healthRecords.find((r) => r.id === recordId);
    if (!record) return false;
    record.diagnosis = fakeDiagnosis;
    record.prescription = fakePrescription;
    record.summary = `[MODIFIED-UNAUTHORIZED] ${fakeDiagnosis}`;
    record.tampered = true;
    record.verified = false;
    return true;
  }

  public restoreHealthRecords(): void {
    this.healthRecords.forEach((r) => {
      r.tampered = false;
    });
  }

  public getStats() {
    return {
      totalUsers: this.users.length,
      totalPatients: this.patients.length,
      totalDoctors: this.doctors.length,
      totalAppointments: this.appointments.length,
      totalConsultations: this.consultations.length,
      totalHealthRecords: this.healthRecords.length,
      blockchainBlocks: globalBlockchain.getChain().length,
      blockchainTransactions: globalBlockchain.getAllTransactions().length,
    };
  }
}

export const globalDB = new SmartHealthDatabase();
