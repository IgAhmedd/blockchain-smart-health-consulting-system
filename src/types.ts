export type UserRole = 'PATIENT' | 'DOCTOR' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone: string;
  age: number;
  gender: string;
  address: string;
  avatar?: string;
  createdAt?: string;
}

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  email: string;
  specialization: string;
  qualifications: string;
  experienceYears: number;
  consultationFee: number;
  rating: number;
  availability: string;
  hospital: string;
  bio: string;
  avatarUrl?: string;
  registrationNumber?: string;
  departmentCode?: string;
}

export interface Patient {
  id: string;
  userId: string;
  name: string;
  email: string;
  age: number;
  gender: string;
  phone: string;
  address: string;
  bloodGroup: string;
  allergies: string;
  emergencyContact: string;
  // Extended Clinical & ABDM Details
  dateOfBirth?: string;
  city?: string;
  state?: string;
  pincode?: string;
  chronicConditions?: string;
  emergencyContactName?: string;
  emergencyRelation?: string;
  abhaNumber?: string;
  abhaAddress?: string;
  blockchainWallet?: string;
  academicRole?: string;
  primaryHospital?: string;
  insuranceStatus?: string;
  lastCheckupDate?: string;
  baselineVitals?: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    oxygenLevel: string;
    heightCm: number;
    weightKg: number;
    bmi: number;
  };
}

export interface IndianHospital {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  type: string;
  accreditation: string;
  bedCount: number;
  emergencyHelpline: string;
  specialities: string[];
  validatorNode: string;
  establishedYear: number;
  rating: number;
  imageUrl: string;
  contactPhone: string;
  contactEmail: string;
}

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Scheduled' | 'Completed' | 'Cancelled';
export type BookingType = 'Standard' | 'Pre-booking' | 'Emergency';
export type PriorityLevel = 'Normal' | 'High' | 'Emergency';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
  bookingType?: BookingType;
  priority?: PriorityLevel;
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export type ConsultationStatus = 'Requested' | 'In Progress' | 'Completed' | 'Cancelled';

export interface Consultation {
  id: string;
  appointmentId?: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  symptoms: string;
  doctorNotes?: string;
  diagnosis?: string;
  prescription?: string;
  vitals?: {
    bloodPressure?: string;
    heartRate?: string;
    temperature?: string;
    oxygenLevel?: string;
  };
  status: ConsultationStatus;
  recordHash?: string;
  blockIndex?: number;
  txHash?: string;
  createdAt: string;
  completedAt?: string;
}

export interface HealthRecord {
  id: string;
  consultationId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string;
  diagnosis: string;
  prescription: string;
  vitals?: {
    bloodPressure?: string;
    heartRate?: string;
    temperature?: string;
    oxygenLevel?: string;
  };
  summary: string;
  treatmentSummary?: string;
  status: 'Active' | 'Archived';
  verificationHash: string;
  blockIndex: number;
  txHash: string;
  verified: boolean;
  tampered?: boolean;
}

export interface BlockTransaction {
  txHash: string;
  blockIndex?: number;
  recordId: string;
  patientId: string;
  doctorId: string;
  recordHash: string;
  timestamp: number;
  action: string;
  payloadSummary: string;
}

export interface Block {
  index: number;
  timestamp: number;
  transactions: BlockTransaction[];
  previousHash: string;
  hash: string;
  nonce: number;
  merkleRoot: string;
  validator: string;
}

export interface BlockchainValidation {
  isValid: boolean;
  totalBlocks: number;
  totalTransactions: number;
  brokenBlockIndex?: number;
  error?: string;
  checkedAt: string;
  details: {
    index: number;
    validHash: boolean;
    validPreviousHash: boolean;
    calculatedHash: string;
    storedHash: string;
  }[];
}

export interface VerificationResult {
  recordId: string;
  verified: boolean;
  computedHash: string;
  storedBlockchainHash: string;
  blockIndex: number;
  txHash: string;
  blockTimestamp: number;
  chainIntegrity: boolean;
  tamperDetected: boolean;
  details: string;
}

export interface TeamMember {
  id: number;
  name: string;
  age: number;
  location: string;
  role: string;
}

export interface ProjectMetadata {
  title: string;
  domain: string;
  projectType: string;
  teamMembers: TeamMember[];
}
