from flask import Blueprint, request, jsonify
from ..database.database import get_db_connection

doctor_bp = Blueprint("doctor_bp", __name__)

@doctor_bp.route("", methods=["GET"])
def get_doctors():
    specialization = request.args.get("specialization")
    conn = get_db_connection()
    if specialization and specialization != "All":
        doctors = conn.execute("SELECT * FROM doctors WHERE specialization = ?", (specialization,)).fetchall()
    else:
        doctors = conn.execute("SELECT * FROM doctors").fetchall()
    conn.close()
    return jsonify({"doctors": [dict(d) for d in doctors]}), 200

@doctor_bp.route("/<doctor_id>", methods=["GET"])
def get_doctor(doctor_id):
    conn = get_db_connection()
    doctor = conn.execute("SELECT * FROM doctors WHERE id = ? OR user_id = ?", (doctor_id, doctor_id)).fetchone()
    conn.close()
    if not doctor:
        return jsonify({"error": "Doctor not found"}), 404
    return jsonify({"doctor": dict(doctor)}), 200
