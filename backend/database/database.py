import sqlite3
import os
import json
import hashlib
from werkzeug.security import generate_password_hash

DB_PATH = os.path.join(os.path.dirname(__file__), "health.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_database():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create Tables
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL,
        phone TEXT,
        age INTEGER,
        gender TEXT,
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS doctors (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        specialization TEXT NOT NULL,
        qualifications TEXT NOT NULL,
        experience_years INTEGER NOT NULL,
        consultation_fee REAL NOT NULL,
        rating REAL DEFAULT 4.9,
        availability TEXT,
        hospital TEXT,
        bio TEXT,
        avatar_url TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS patients (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        age INTEGER NOT NULL,
        gender TEXT NOT NULL,
        phone TEXT,
        address TEXT,
        blood_group TEXT,
        allergies TEXT,
        emergency_contact TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS appointments (
        id TEXT PRIMARY KEY,
        patient_id TEXT NOT NULL,
        patient_name TEXT NOT NULL,
        patient_email TEXT NOT NULL,
        doctor_id TEXT NOT NULL,
        doctor_name TEXT NOT NULL,
        doctor_specialization TEXT NOT NULL,
        appointment_date TEXT NOT NULL,
        appointment_time TEXT NOT NULL,
        reason TEXT NOT NULL,
        status TEXT DEFAULT 'Pending',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(patient_id) REFERENCES patients(id),
        FOREIGN KEY(doctor_id) REFERENCES doctors(id)
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS consultations (
        id TEXT PRIMARY KEY,
        appointment_id TEXT,
        patient_id TEXT NOT NULL,
        patient_name TEXT NOT NULL,
        patient_age INTEGER,
        patient_gender TEXT,
        doctor_id TEXT NOT NULL,
        doctor_name TEXT NOT NULL,
        doctor_specialization TEXT NOT NULL,
        symptoms TEXT NOT NULL,
        doctor_notes TEXT,
        diagnosis TEXT,
        prescription TEXT,
        vitals_json TEXT,
        status TEXT DEFAULT 'Requested',
        record_hash TEXT,
        block_index INTEGER,
        tx_hash TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP,
        FOREIGN KEY(patient_id) REFERENCES patients(id),
        FOREIGN KEY(doctor_id) REFERENCES doctors(id)
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS health_records (
        id TEXT PRIMARY KEY,
        consultation_id TEXT NOT NULL,
        patient_id TEXT NOT NULL,
        patient_name TEXT NOT NULL,
        doctor_id TEXT NOT NULL,
        doctor_name TEXT NOT NULL,
        doctor_specialization TEXT NOT NULL,
        record_date TEXT NOT NULL,
        diagnosis TEXT NOT NULL,
        prescription TEXT NOT NULL,
        summary TEXT NOT NULL,
        vitals_json TEXT,
        status TEXT DEFAULT 'Active',
        verification_hash TEXT NOT NULL,
        block_index INTEGER NOT NULL,
        tx_hash TEXT NOT NULL,
        verified INTEGER DEFAULT 1,
        FOREIGN KEY(consultation_id) REFERENCES consultations(id),
        FOREIGN KEY(patient_id) REFERENCES patients(id),
        FOREIGN KEY(doctor_id) REFERENCES doctors(id)
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS blockchain_transactions (
        tx_hash TEXT PRIMARY KEY,
        block_index INTEGER NOT NULL,
        record_id TEXT NOT NULL,
        patient_id TEXT NOT NULL,
        doctor_id TEXT NOT NULL,
        record_hash TEXT NOT NULL,
        timestamp INTEGER NOT NULL,
        action TEXT NOT NULL,
        payload_summary TEXT NOT NULL
    );
    """)

    # Seed initial demo data if empty
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        demo_pwd = generate_password_hash("password123")

        # 1. Patients (4 Team Members)
        team_members = [
            ("pat-1", "usr-pat-1", "Narendra", "narendra.demo@example.com", 19, "Male", "+91 98765 43210", "Banjara Hills, Hyderabad, Telangana", "O+", "Penicillin", "+91 98765 00001"),
            ("pat-2", "usr-pat-2", "Ahmed", "ahmed.demo@example.com", 21, "Male", "+91 98765 43214", "Jubilee Hills, Hyderabad, Telangana", "O-", "Sulfa Drugs", "+91 98765 00005"),
            ("pat-3", "usr-pat-3", "Teja", "teja.demo@example.com", 22, "Male", "+91 98765 43215", "Kondapur, Hyderabad, Telangana", "B+", "None", "+91 98765 00006"),
            ("pat-4", "usr-pat-4", "Rahul", "rahul.demo@example.com", 20, "Male", "+91 98765 43216", "Secunderabad, Hyderabad, Telangana", "O+", "Dust, Pollen", "+91 98765 00007"),
        ]

        for pid, uid, name, email, age, gender, phone, addr, blood, allergy, emg in team_members:
            cursor.execute(
                "INSERT INTO users (id, name, email, password_hash, role, phone, age, gender, address) VALUES (?, ?, ?, ?, 'PATIENT', ?, ?, ?, ?)",
                (uid, name, email, demo_pwd, phone, age, gender, addr)
            )
            cursor.execute(
                "INSERT INTO patients (id, user_id, name, email, age, gender, phone, address, blood_group, allergies, emergency_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (pid, uid, name, email, age, gender, phone, addr, blood, allergy, emg)
            )

        # 2. Doctors (All Indian Names)
        doctors_data = [
            ("doc-1", "usr-doc-1", "Dr. Priya Sharma, MD", "dr.priya@smarthealth.demo", "Cardiology", "MBBS, MD (Cardiology), FACC", 12, 750.0, 4.9, "Mon - Fri, 09:00 AM - 04:00 PM", "Apollo Hospitals, Jubilee Hills, Hyderabad", "Specialist in preventative cardiology and echocardiography.", "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300"),
            ("doc-2", "usr-doc-2", "Dr. Rajesh Rao, MD", "dr.rajesh@smarthealth.demo", "Neurology", "MBBS, DM (Neurology), FAAN", 15, 850.0, 4.8, "Mon - Sat, 10:00 AM - 05:00 PM", "Care Hospitals, Banjara Hills, Hyderabad", "Senior Neurologist focusing on cognitive healthcare and migraine management.", "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300"),
            ("doc-3", "usr-doc-3", "Dr. Ananya Reddy, MBBS, MD", "dr.ananya@smarthealth.demo", "General Physician", "MBBS, MD (Internal Medicine)", 9, 500.0, 4.9, "Mon - Sun, 08:30 AM - 06:00 PM", "Yashoda Hospitals, Somajiguda, Hyderabad", "Comprehensive primary health diagnostics and lifestyle consultation.", "https://images.unsplash.com/photo-1594824813591-e4088924b162?auto=format&fit=crop&q=80&w=300"),
            ("doc-4", "usr-doc-4", "Dr. Vikram Varma, MD", "dr.vikram@smarthealth.demo", "Dermatology", "MBBS, MD (Dermatology)", 8, 600.0, 4.7, "Tue - Sat, 11:00 AM - 04:30 PM", "KIMS Hospitals, Secunderabad, Hyderabad", "Clinical dermatologist specialized in eczema, psoriasis, and skin health.", "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300"),
        ]

        for did, uid, name, email, spec, qual, exp, fee, rating, avail, hosp, bio, avatar in doctors_data:
            cursor.execute(
                "INSERT INTO users (id, name, email, password_hash, role, phone, age, gender, address) VALUES (?, ?, ?, ?, 'DOCTOR', '+91 91234 56789', 38, 'Doctor', ?)",
                (uid, name, email, demo_pwd, hosp)
            )
            cursor.execute(
                "INSERT INTO doctors (id, user_id, name, email, specialization, qualifications, experience_years, consultation_fee, rating, availability, hospital, bio, avatar_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (did, uid, name, email, spec, qual, exp, fee, rating, avail, hosp, bio, avatar)
            )

        # 3. Admin
        cursor.execute(
            "INSERT INTO users (id, name, email, password_hash, role, phone, age, gender, address) VALUES ('usr-admin-1', 'System Administrator', 'admin.demo@example.com', ?, 'ADMIN', '+91 90000 00000', 30, 'Admin', 'Smart Health Blockchain Node HQ, Hyderabad')",
            (demo_pwd,)
        )

    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_database()
    print("Database initialized successfully at:", DB_PATH)
