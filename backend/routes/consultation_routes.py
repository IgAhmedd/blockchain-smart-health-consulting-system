from flask import Blueprint, request, jsonify
import time
import json
from datetime import datetime
from ..database.database import get_db_connection
from ..blockchain.blockchain import Blockchain
from ..utils.hashing import hash_health_record

consultation_bp = Blueprint("consultation_bp", __name__)
blockchain_instance = Blockchain()

@consultation_bp.route("", methods=["GET"])
def get_consultations():
    patient_id = request.args.get("patientId")
    doctor_id = request.args.get("doctorId")
    conn = get_db_connection()
    if patient_id:
        cns = conn.execute("SELECT * FROM consultations WHERE patient_id = ? ORDER BY created_at DESC", (patient_id,)).fetchall()
    elif doctor_id:
        cns = conn.execute("SELECT * FROM consultations WHERE doctor_id = ? ORDER BY created_at DESC", (doctor_id,)).fetchall()
    else:
        cns = conn.execute("SELECT * FROM consultations ORDER BY created_at DESC").fetchall()
    conn.close()
    return jsonify({"consultations": [dict(c) for c in cns]}), 200

@consultation_bp.route("/<cns_id>", methods=["GET"])
def get_consultation(cns_id):
    conn = get_db_connection()
    cns = conn.execute("SELECT * FROM consultations WHERE id = ?", (cns_id,)).fetchone()
    conn.close()
    if not cns:
        return jsonify({"error": "Consultation not found"}), 404
    return jsonify({"consultation": dict(cns)}), 200

@consultation_bp.route("", methods=["POST"])
def request_consultation():
    data = request.get_json() or {}
    patient_id = data.get("patientId")
    doctor_id = data.get("doctorId")
    symptoms = data.get("symptoms")
    apt_id = data.get("appointmentId")

    if not patient_id or not doctor_id or not symptoms:
        return jsonify({"error": "patientId, doctorId, and symptoms are required"}), 400

    conn = get_db_connection()
    patient = conn.execute("SELECT * FROM patients WHERE id = ? OR user_id = ?", (patient_id, patient_id)).fetchone()
    doctor = conn.execute("SELECT * FROM doctors WHERE id = ? OR user_id = ?", (doctor_id, doctor_id)).fetchone()

    if not patient or not doctor:
        conn.close()
        return jsonify({"error": "Patient or Doctor not found"}), 404

    cns_id = f"cns-{int(time.time() * 1000)}"
    conn.execute(
        "INSERT INTO consultations (id, appointment_id, patient_id, patient_name, patient_age, patient_gender, doctor_id, doctor_name, doctor_specialization, symptoms, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Requested')",
        (cns_id, apt_id, patient["id"], patient["name"], patient["age"], patient["gender"], doctor["id"], doctor["name"], doctor["specialization"], symptoms)
    )
    conn.commit()
    created = conn.execute("SELECT * FROM consultations WHERE id = ?", (cns_id,)).fetchone()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Consultation request submitted to doctor",
        "consultation": dict(created)
    }), 201

@consultation_bp.route("/<cns_id>/complete", methods=["POST"])
def complete_consultation(cns_id):
    data = request.get_json() or {}
    diagnosis = data.get("diagnosis")
    prescription = data.get("prescription")
    doctor_notes = data.get("doctorNotes", "Verified and documented by attending doctor.")
    vitals = data.get("vitals", {})

    if not diagnosis or not prescription:
        return jsonify({"error": "Diagnosis and prescription are required to complete consultation"}), 400

    conn = get_db_connection()
    cns = conn.execute("SELECT * FROM consultations WHERE id = ?", (cns_id,)).fetchone()
    if not cns:
        conn.close()
        return jsonify({"error": "Consultation not found"}), 404

    now_iso = datetime.now().isoformat()
    record_date = now_iso.split("T")[0]
    rec_id = f"REC-{int(time.time() * 1000)}"
    summary = f"{diagnosis} | Prescribed: {prescription}"

    # 1. Compute SHA-256 Hash of health record
    record_dict = {
        "id": rec_id,
        "consultationId": cns["id"],
        "patientId": cns["patient_id"],
        "doctorId": cns["doctor_id"],
        "date": record_date,
        "diagnosis": diagnosis,
        "prescription": prescription,
        "summary": summary
    }
    record_hash = hash_health_record(record_dict)

    # 2. Mine Block on Blockchain
    payload_summary = f"Record for {cns['patient_name']} ({cns['doctor_specialization']})"
    mined_block, tx = blockchain_instance.add_record(
        rec_id,
        cns["patient_id"],
        cns["doctor_id"],
        record_hash,
        payload_summary
    )

    # 3. Update Consultation and Insert Health Record
    conn.execute(
        "UPDATE consultations SET status = 'Completed', diagnosis = ?, prescription = ?, doctor_notes = ?, vitals_json = ?, completed_at = ?, record_hash = ?, block_index = ?, tx_hash = ? WHERE id = ?",
        (diagnosis, prescription, doctor_notes, json.dumps(vitals), now_iso, record_hash, mined_block.index, tx.tx_hash, cns_id)
    )

    conn.execute(
        "INSERT INTO health_records (id, consultation_id, patient_id, patient_name, doctor_id, doctor_name, doctor_specialization, record_date, diagnosis, prescription, summary, vitals_json, status, verification_hash, block_index, tx_hash, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Active', ?, ?, ?, 1)",
        (rec_id, cns["id"], cns["patient_id"], cns["patient_name"], cns["doctor_id"], cns["doctor_name"], cns["doctor_specialization"], record_date, diagnosis, prescription, summary, json.dumps(vitals), record_hash, mined_block.index, tx.tx_hash)
    )

    conn.execute(
        "INSERT INTO blockchain_transactions (tx_hash, block_index, record_id, patient_id, doctor_id, record_hash, timestamp, action, payload_summary) VALUES (?, ?, ?, ?, ?, ?, ?, 'HEALTH_RECORD_COMMITTED', ?)",
        (tx.tx_hash, mined_block.index, rec_id, cns["patient_id"], cns["doctor_id"], record_hash, tx.timestamp, payload_summary)
    )

    # If linked to appointment, complete appointment
    if cns["appointment_id"]:
        conn.execute("UPDATE appointments SET status = 'Completed' WHERE id = ?", (cns["appointment_id"],))

    conn.commit()
    updated_cns = conn.execute("SELECT * FROM consultations WHERE id = ?", (cns_id,)).fetchone()
    health_rec = conn.execute("SELECT * FROM health_records WHERE id = ?", (rec_id,)).fetchone()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Consultation completed and cryptographically anchored to blockchain ledger",
        "consultation": dict(updated_cns),
        "healthRecord": dict(health_rec),
        "blockchain": {
            "blockIndex": mined_block.index,
            "blockHash": mined_block.hash,
            "txHash": tx.tx_hash,
            "recordHash": record_hash,
            "nonce": mined_block.nonce
        }
    }), 200
