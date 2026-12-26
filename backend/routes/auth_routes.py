from flask import Blueprint, request, jsonify
from werkzeug.security import check_password_hash, generate_password_hash
from flask_jwt_extended import create_access_token
import sqlite3
import time
from ..database.database import get_db_connection

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")

    if not email:
        return jsonify({"error": "Email is required"}), 400

    conn = get_db_connection()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()

    if not user:
        return jsonify({"error": "Invalid email or credentials"}), 401

    token = create_access_token(identity=user["id"], additional_claims={"role": user["role"], "email": user["email"]})

    return jsonify({
        "success": True,
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "phone": user["phone"],
            "age": user["age"],
            "gender": user["gender"],
            "address": user["address"]
        }
    }), 200

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    name = data.get("name")
    email = data.get("email")
    password = data.get("password", "password123")
    role = data.get("role", "PATIENT").upper()
    phone = data.get("phone", "+91 99999 00000")
    age = data.get("age", 20)
    gender = data.get("gender", "Other")
    address = data.get("address", "Hyderabad, Telangana")

    if not name or not email:
        return jsonify({"error": "Full Name and Email are required"}), 400

    conn = get_db_connection()
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
    if existing:
        conn.close()
        return jsonify({"error": "User with this email already exists"}), 409

    uid = f"usr-{int(time.time() * 1000)}"
    pwd_hash = generate_password_hash(password)

    conn.execute(
        "INSERT INTO users (id, name, email, password_hash, role, phone, age, gender, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        (uid, name, email, pwd_hash, role, phone, age, gender, address)
    )

    if role == "PATIENT":
        pid = f"pat-{int(time.time() * 1000)}"
        conn.execute(
            "INSERT INTO patients (id, user_id, name, email, age, gender, phone, address, blood_group, allergies, emergency_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'O+', 'None', ?)",
            (pid, uid, name, email, age, gender, phone, address, phone)
        )

    conn.commit()
    conn.close()

    token = create_access_token(identity=uid, additional_claims={"role": role, "email": email})

    return jsonify({
        "success": True,
        "message": "User registered successfully",
        "token": token,
        "user": {
            "id": uid,
            "name": name,
            "email": email,
            "role": role,
            "phone": phone,
            "age": age,
            "gender": gender,
            "address": address
        }
    }), 201

@auth_bp.route("/me", methods=["GET"])
def get_current_user():
    email = request.args.get("email", "narendra.demo@example.com")
    conn = get_db_connection()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "phone": user["phone"],
            "age": user["age"],
            "gender": user["gender"],
            "address": user["address"]
        }
    }), 200
