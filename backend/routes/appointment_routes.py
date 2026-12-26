from flask import Blueprint, request, jsonify
import time
from ..database.database import get_db_connection

appointment_bp = Blueprint("appointment_bp", __name__)

@appointment_bp.route("", methods=["GET"])
def get_appointments():
    patient_id = request.args.get("patientId")
    doctor_id = request.args.get("doctorId")
    conn = get_db_connection()
    if patient_id:
        apts = conn.execute("SELECT * FROM appointments WHERE patient_id = ? ORDER BY created_at DESC", (patient_id,)).fetchall()
    elif doctor_id:
        apts = conn.execute("SELECT * FROM appointments WHERE doctor_id = ? ORDER BY created_at DESC", (doctor_id,)).fetchall()
    else:
        apts = conn.execute("SELECT * FROM appointments ORDER BY created_at DESC").fetchall()
    conn.close()
    return jsonify({"appointments": [dict(a) for a in apts]}), 200

@appointment_bp.route("", methods=["POST"])
def create_appointment():
    data = request.get_json() or {}
    patient_id = data.get("patientId")
    doctor_id = data.get("doctorId")
    apt_date = data.get("date")
    apt_time = data.get("time")
    reason = data.get("reason", "Routine clinical checkup and consultation.")

    if not patient_id or not doctor_id or not apt_date or not apt_time:
        return jsonify({"error": "Missing required fields (patientId, doctorId, date, time)"}), 400

    conn = get_db_connection()
    patient = conn.execute("SELECT * FROM patients WHERE id = ? OR user_id = ?", (patient_id, patient_id)).fetchone()
    doctor = conn.execute("SELECT * FROM doctors WHERE id = ? OR user_id = ?", (doctor_id, doctor_id)).fetchone()

    if not patient or not doctor:
        conn.close()
        return jsonify({"error": "Patient or Doctor not found"}), 404

    # Check duplicate
    conflict = conn.execute(
        "SELECT id FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != 'Cancelled'",
        (doctor["id"], apt_date, apt_time)
    ).fetchone()
    if conflict:
        conn.close()
        return jsonify({"error": "Doctor is already booked for this specific date and time slot"}), 409

    apt_id = f"apt-{int(time.time() * 1000)}"
    conn.execute(
        "INSERT INTO appointments (id, patient_id, patient_name, patient_email, doctor_id, doctor_name, doctor_specialization, appointment_date, appointment_time, reason, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed')",
        (apt_id, patient["id"], patient["name"], patient["email"], doctor["id"], doctor["name"], doctor["specialization"], apt_date, apt_time, reason)
    )
    conn.commit()
    created = conn.execute("SELECT * FROM appointments WHERE id = ?", (apt_id,)).fetchone()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Appointment confirmed successfully",
        "appointment": dict(created)
    }), 201

@appointment_bp.route("/<apt_id>", methods=["PUT"])
def update_appointment(apt_id):
    data = request.get_json() or {}
    conn = get_db_connection()
    conn.execute(
        "UPDATE appointments SET status = COALESCE(?, status), notes = COALESCE(?, notes) WHERE id = ?",
        (data.get("status"), data.get("notes"), apt_id)
    )
    conn.commit()
    updated = conn.execute("SELECT * FROM appointments WHERE id = ?", (apt_id,)).fetchone()
    conn.close()
    if not updated:
        return jsonify({"error": "Appointment not found"}), 404
    return jsonify({"success": True, "appointment": dict(updated)}), 200

@appointment_bp.route("/<apt_id>", methods=["DELETE"])
def cancel_appointment(apt_id):
    conn = get_db_connection()
    conn.execute("UPDATE appointments SET status = 'Cancelled' WHERE id = ?", (apt_id,))
    conn.commit()
    conn.close()
    return jsonify({"success": True, "message": "Appointment cancelled successfully"}), 200
