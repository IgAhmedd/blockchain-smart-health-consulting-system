// Centralized REST API Service for Smart Health Blockchain System
const API_BASE_URL = window.location.origin.includes(':3000') || window.location.origin.includes('run.app')
  ? '/api'
  : 'http://127.0.0.1:5000/api';

const ApiService = {
  getToken() {
    return localStorage.getItem('smarthealth_jwt_token') || '';
  },

  setToken(token) {
    localStorage.setItem('smarthealth_jwt_token', token);
  },

  getCurrentUser() {
    const raw = localStorage.getItem('smarthealth_user');
    return raw ? JSON.parse(raw) : null;
  },

  setCurrentUser(user) {
    localStorage.setItem('smarthealth_user', JSON.stringify(user));
  },

  async request(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Server request failed');
      }
      return data;
    } catch (err) {
      console.error(`API Error on ${endpoint}:`, err);
      throw err;
    }
  },

  // Auth
  login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Doctors
  getDoctors(specialization = '') {
    const query = specialization ? `?specialization=${encodeURIComponent(specialization)}` : '';
    return this.request(`/doctors${query}`);
  },

  getDoctorById(id) {
    return this.request(`/doctors/${id}`);
  },

  // Appointments
  getAppointments(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/appointments${query ? `?${query}` : ''}`);
  },

  bookAppointment(data) {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateAppointment(id, data) {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Consultations
  getConsultations(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/consultations${query ? `?${query}` : ''}`);
  },

  requestConsultation(data) {
    return this.request('/consultations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  completeConsultation(id, data) {
    return this.request(`/consultations/${id}/complete`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Health Records
  getHealthRecords(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/health-records${query ? `?${query}` : ''}`);
  },

  tamperHealthRecord(recordId, fakeDiagnosis, fakePrescription) {
    return this.request('/health-records/tamper', {
      method: 'POST',
      body: JSON.stringify({ recordId, fakeDiagnosis, fakePrescription }),
    });
  },

  // Blockchain
  getBlockchain() {
    return this.request('/blockchain');
  },

  validateBlockchain() {
    return this.request('/blockchain/validate');
  },

  getTransactions() {
    return this.request('/blockchain/transactions');
  },

  verifyRecord(recordId) {
    return this.request(`/blockchain/verify/${recordId}`);
  },

  tamperBlock(blockIndex, fakeHash) {
    return this.request('/blockchain/tamper-block', {
      method: 'POST',
      body: JSON.stringify({ blockIndex, fakeHash }),
    });
  },

  restoreBlockchain() {
    return this.request('/blockchain/restore', { method: 'POST' });
  },

  getStats() {
    return this.request('/stats/overview');
  },
};

window.ApiService = ApiService;
