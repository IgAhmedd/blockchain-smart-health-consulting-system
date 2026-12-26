from flask import Blueprint, request, jsonify
from ..database.database import get_db_connection

patient_bp = Blueprint("patient_bp", __name__)

@patient_bp.route("", methods=["GET"])
def get_patients():
    conn = get_db_connection()
    patients = conn.execute("SELECT * FROM patients").fetchall()
    conn.close()
    return jsonify({"patients": [dict(p) for p in patients]}), 200

@patient_bp.route("/profile", methods=["GET"])
def get_patient_profile():
    user_id = request.args.get("userId")
    email = request.args.get("email")
    conn = get_db_connection()
    
    if user_id:
        patient = conn.execute("SELECT * FROM patients WHERE user_id = ? OR id = ?", (user_id, user_id)).fetchone()
    elif email:
        patient = conn.execute("SELECT * FROM patients WHERE email = ?", (email,)).fetchone()
    else:
        patient = conn.execute("SELECT * FROM patients LIMIT 1").fetchone()
        
    conn.close()
    if not patient:
        return jsonify({"error": "Patient profile not found"}), 404
        
    return jsonify({"patient": dict(patient)}), 200

@patient_bp.route("/profile", methods=["PUT"])
def update_patient_profile():
    data = request.get_json() or {}
    user_id = data.get("userId")
    if not user_id:
        return jsonify({"error": "userId is required"}), 400

    conn = get_db_connection()
    conn.execute(
        "UPDATE patients SET name = COALESCE(?, name), phone = COALESCE(?, phone), address = COALESCE(?, address), blood_group = COALESCE(?, blood_group), allergies = COALESCE(?, allergies) WHERE user_id = ? OR id = ?",
        (data.get("name"), data.get("phone"), data.get("address"), data.get("bloodGroup"), data.get("allergies"), user_id, user_id)
    )
    conn.commit()
    patient = conn.execute("SELECT * FROM patients WHERE user_id = ? OR id = ?", (user_id, user_id)).fetchone()
    conn.close()
    
    return jsonify({"success": True, "patient": dict(patient)}), 200
