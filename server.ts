import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { globalBlockchain, HealthcareBlockchain } from './server/blockchain';
import { globalDB } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS Headers for API requests
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // ==========================================
  // REST API ENDPOINTS
  // ==========================================

  // 1. Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'healthy',
      system: 'Blockchain-Based Smart Health Consulting Online System',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // 2. Authentication APIs
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const user = globalDB.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'User not found with this email' });
    }

    // In demo environment, verify user exists
    const patientProfile = user.role === 'PATIENT' ? globalDB.getPatientById(user.id) : undefined;
    const doctorProfile = user.role === 'DOCTOR' ? globalDB.getDoctorById(user.id) : undefined;

    // Simulate signed JWT Token
    const token = `jwt_token_${user.id}_${Date.now()}`;

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user,
      profile: patientProfile || doctorProfile,
    });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, phone, age, gender, address, role, password } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const existing = globalDB.getUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'A user with this email already exists' });
    }

    const userRole = role === 'DOCTOR' ? 'DOCTOR' : role === 'ADMIN' ? 'ADMIN' : 'PATIENT';
    const newUser = globalDB.createUser({
      name,
      email,
      phone: phone || '+91 99999 00000',
      age: Number(age) || 20,
      gender: gender || 'Other',
      address: address || 'Hyderabad, Telangana',
      role: userRole,
    });

    const token = `jwt_token_${newUser.id}_${Date.now()}`;
    const patientProfile = userRole === 'PATIENT' ? globalDB.getPatientById(newUser.id) : undefined;

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: newUser,
      profile: patientProfile,
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const email = req.query.email as string;
    if (email) {
      const user = globalDB.getUserByEmail(email);
      if (user) {
        const patientProfile = user.role === 'PATIENT' ? globalDB.getPatientById(user.id) : undefined;
        const doctorProfile = user.role === 'DOCTOR' ? globalDB.getDoctorById(user.id) : undefined;
        return res.json({ user, profile: patientProfile || doctorProfile });
      }
    }
    // Default fallback to first patient Narendra
    const defaultUser = globalDB.getUsers()[0];
    const profile = globalDB.getPatientById(defaultUser.id);
    res.json({ user: defaultUser, profile });
  });

  // 3. Patients APIs
  app.get('/api/patients', (req, res) => {
    res.json({ patients: globalDB.getPatients() });
  });

  app.get('/api/patients/profile', (req, res) => {
    const userId = req.query.userId as string;
    if (userId) {
      const patient = globalDB.getPatientById(userId);
      if (patient) return res.json({ patient });
    }
    const defaultPatient = globalDB.getPatients()[0];
    res.json({ patient: defaultPatient });
  });

  app.put('/api/patients/profile', (req, res) => {
    const { userId, ...updates } = req.body;
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }
    const updated = globalDB.updatePatientProfile(userId, updates);
    if (!updated) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json({ success: true, patient: updated });
  });

  // 3b. Indian Hospitals APIs
  app.get('/api/hospitals', (req, res) => {
    const city = req.query.city as string;
    let hospitals = globalDB.getHospitals();
    if (city && city !== 'All') {
      hospitals = hospitals.filter((h) => h.city.toLowerCase() === city.toLowerCase());
    }
    res.json({ hospitals });
  });

  app.get('/api/hospitals/:id', (req, res) => {
    const hospital = globalDB.getHospitalById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found' });
    }
    res.json({ hospital });
  });

  // 4. Doctors APIs
  app.get('/api/doctors', (req, res) => {
    const specialization = req.query.specialization as string;
    let docs = globalDB.getDoctors();
    if (specialization && specialization !== 'All') {
      docs = docs.filter((d) => d.specialization.toLowerCase() === specialization.toLowerCase());
    }
    res.json({ doctors: docs });
  });

  app.get('/api/doctors/:id', (req, res) => {
    const doctor = globalDB.getDoctorById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    res.json({ doctor });
  });

  // 5. Appointments APIs
  app.get('/api/appointments', (req, res) => {
    const { patientId, doctorId } = req.query;
    let appointments = globalDB.getAppointments();
    if (patientId) {
      appointments = globalDB.getAppointmentsByPatient(patientId as string);
    } else if (doctorId) {
      appointments = globalDB.getAppointmentsByDoctor(doctorId as string);
    }
    res.json({ appointments });
  });

  app.post('/api/appointments', (req, res) => {
    const { patientId, doctorId, date, time, reason } = req.body;
    if (!patientId || !doctorId || !date || !time) {
      return res.status(400).json({ error: 'Missing required appointment fields (patientId, doctorId, date, time)' });
    }

    const patient = globalDB.getPatientById(patientId);
    const doctor = globalDB.getDoctorById(doctorId);

    if (!patient || !doctor) {
      return res.status(404).json({ error: 'Patient or Doctor not found' });
    }

    // Check for duplicate conflict
    const existing = globalDB.getAppointments().find(
      (a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'Cancelled'
    );
    if (existing) {
      return res.status(409).json({ error: 'Doctor already has an appointment booked for this time slot' });
    }

    const newApt = globalDB.createAppointment({
      patientId: patient.id,
      patientName: patient.name,
      patientEmail: patient.email,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      date,
      time,
      reason: reason || 'General medical health evaluation and consultation.',
      status: 'Confirmed',
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment: newApt,
    });
  });

  app.put('/api/appointments/:id', (req, res) => {
    const updated = globalDB.updateAppointment(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json({ success: true, appointment: updated });
  });

  app.delete('/api/appointments/:id', (req, res) => {
    const success = globalDB.deleteAppointment(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json({ success: true, message: 'Appointment cancelled' });
  });

  // 6. Consultations APIs
  app.get('/api/consultations', (req, res) => {
    const { patientId, doctorId } = req.query;
    let consultations = globalDB.getConsultations();
    if (patientId) {
      consultations = globalDB.getConsultationsByPatient(patientId as string);
    } else if (doctorId) {
      consultations = globalDB.getConsultationsByDoctor(doctorId as string);
    }
    res.json({ consultations });
  });

  app.get('/api/consultations/:id', (req, res) => {
    const cns = globalDB.getConsultationById(req.params.id);
    if (!cns) {
      return res.status(404).json({ error: 'Consultation not found' });
    }
    res.json({ consultation: cns });
  });

  app.post('/api/consultations', (req, res) => {
    const { patientId, doctorId, symptoms, appointmentId } = req.body;
    if (!patientId || !doctorId || !symptoms) {
      return res.status(400).json({ error: 'patientId, doctorId, and symptoms are required' });
    }

    const patient = globalDB.getPatientById(patientId);
    const doctor = globalDB.getDoctorById(doctorId);

    if (!patient || !doctor) {
      return res.status(404).json({ error: 'Patient or Doctor not found' });
    }

    const newCns = globalDB.createConsultation({
      appointmentId,
      patientId: patient.id,
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialization: doctor.specialization,
      symptoms,
      status: 'Requested',
    });

    res.status(201).json({
      success: true,
      message: 'Consultation requested successfully',
      consultation: newCns,
    });
  });

  app.put('/api/consultations/:id', (req, res) => {
    const cns = globalDB.getConsultationById(req.params.id);
    if (!cns) return res.status(404).json({ error: 'Consultation not found' });
    Object.assign(cns, req.body);
    res.json({ success: true, consultation: cns });
  });

  app.post('/api/consultations/:id/complete', (req, res) => {
    const { diagnosis, prescription, doctorNotes, vitals } = req.body;
    if (!diagnosis || !prescription) {
      return res.status(400).json({ error: 'Diagnosis and prescription are required to complete consultation' });
    }

    try {
      const result = globalDB.completeConsultation(
        req.params.id,
        diagnosis,
        prescription,
        doctorNotes || 'Consultation completed and verified by attending physician.',
        vitals
      );

      res.json({
        success: true,
        message: 'Consultation completed and cryptographic health record committed to blockchain',
        consultation: result.consultation,
        healthRecord: result.healthRecord,
        blockchainAnchor: {
          blockIndex: result.blockIndex,
          txHash: result.txHash,
          recordHash: result.healthRecord.verificationHash,
          status: 'COMMITTED_AND_MINED',
        },
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to complete consultation' });
    }
  });

  // 7. Health Records APIs
  app.get('/api/health-records', (req, res) => {
    const { patientId } = req.query;
    let records = globalDB.getHealthRecords();
    if (patientId) {
      records = globalDB.getHealthRecordsByPatient(patientId as string);
    }
    res.json({ records });
  });

  app.get('/api/health-records/:id', (req, res) => {
    const record = globalDB.getHealthRecordById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: 'Health record not found' });
    }
    res.json({ record });
  });

  // Academic Demonstration: Tamper record in database to prove blockchain verification works
  app.post('/api/health-records/tamper', (req, res) => {
    const { recordId, fakeDiagnosis, fakePrescription } = req.body;
    if (!recordId) return res.status(400).json({ error: 'recordId is required' });

    const success = globalDB.tamperHealthRecord(
      recordId,
      fakeDiagnosis || '[TAMPERED] Fabricated unauthorized diagnosis without doctor authorization',
      fakePrescription || '[TAMPERED] Unauthorized narcotic prescription change'
    );

    if (!success) return res.status(404).json({ error: 'Record not found' });

    res.json({
      success: true,
      message: 'Database record modified to simulate cyber tampering. Run blockchain verification to observe mismatch!',
      tamperedRecordId: recordId,
    });
  });

  // 8. Blockchain APIs
  app.get('/api/blockchain', (req, res) => {
    res.json({
      chain: globalBlockchain.getChain(),
      length: globalBlockchain.getChain().length,
      latestBlock: globalBlockchain.getLatestBlock(),
    });
  });

  app.get('/api/blockchain/validate', (req, res) => {
    const validation = globalBlockchain.validateChain();
    res.json({ validation });
  });

  app.get('/api/blockchain/transactions', (req, res) => {
    const transactions = globalBlockchain.getAllTransactions();
    res.json({ transactions, count: transactions.length });
  });

  app.get('/api/blockchain/verify/:record_id', (req, res) => {
    const recordId = req.params.record_id;
    const record = globalDB.getHealthRecordById(recordId);

    if (!record) {
      return res.status(404).json({
        error: 'Record not found in database',
        verified: false,
      });
    }

    const verification = globalBlockchain.verifyRecord(recordId, {
      id: record.id,
      consultationId: record.consultationId,
      patientId: record.patientId,
      doctorId: record.doctorId,
      date: record.date,
      diagnosis: record.diagnosis,
      prescription: record.prescription,
      summary: record.summary,
    });

    res.json({
      recordId,
      verification,
      record,
    });
  });

  app.post('/api/blockchain/tamper-block', (req, res) => {
    const { blockIndex, fakeHash } = req.body;
    const index = Number(blockIndex) || 1;
    const success = globalBlockchain.tamperBlockData(
      index,
      fakeHash || HealthcareBlockchain.sha256('FORGED_RECORD_DATA_TAMPERED')
    );

    if (!success) {
      return res.status(400).json({ error: 'Could not tamper block (index out of range or genesis)' });
    }

    res.json({
      success: true,
      message: `Block #${index} payload tampered for academic demonstration. Chain validation will now catch this anomaly!`,
    });
  });

  app.post('/api/blockchain/restore', (req, res) => {
    globalBlockchain.restoreBlockchain();
    globalDB.restoreHealthRecords();
    res.json({
      success: true,
      message: 'Blockchain and database records restored to valid cryptographic state.',
      validation: globalBlockchain.validateChain(),
    });
  });

  // 9. System Statistics Overview
  app.get('/api/stats/overview', (req, res) => {
    const stats = globalDB.getStats();
    const chainValidation = globalBlockchain.validateChain();
    res.json({
      ...stats,
      blockchainValid: chainValidation.isValid,
    });
  });

  // ==========================================
  // Vite Integration (Dev) or Static (Prod)
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Health Blockchain System running on http://localhost:${PORT}`);
  });
}

startServer();
