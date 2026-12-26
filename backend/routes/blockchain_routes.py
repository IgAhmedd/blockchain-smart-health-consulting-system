from flask import Blueprint, request, jsonify
import json
from ..database.database import get_db_connection
from .consultation_routes import blockchain_instance
from ..utils.hashing import hash_health_record

blockchain_bp = Blueprint("blockchain_bp", __name__)

@blockchain_bp.route("", methods=["GET"])
def get_blockchain():
    chain_data = [block.to_dict() for block in blockchain_instance.chain]
    return jsonify({
        "chain": chain_data,
        "length": len(chain_data),
        "latestBlock": blockchain_instance.get_latest_block().to_dict()
    }), 200

@blockchain_bp.route("/validate", methods=["GET"])
def validate_blockchain():
    result = blockchain_instance.validate_chain()
    return jsonify({"validation": result}), 200

@blockchain_bp.route("/transactions", methods=["GET"])
def get_transactions():
    conn = get_db_connection()
    txs = conn.execute("SELECT * FROM blockchain_transactions ORDER BY timestamp DESC").fetchall()
    conn.close()
    return jsonify({"transactions": [dict(t) for t in txs], "count": len(txs)}), 200

@blockchain_bp.route("/verify/<record_id>", methods=["GET"])
def verify_record(record_id):
    conn = get_db_connection()
    rec = conn.execute("SELECT * FROM health_records WHERE id = ?", (record_id,)).fetchone()
    conn.close()

    if not rec:
        return jsonify({"error": "Health record not found in database", "verified": False}), 404

    record_dict = {
        "id": rec["id"],
        "consultationId": rec["consultation_id"],
        "patientId": rec["patient_id"],
        "doctorId": rec["doctor_id"],
        "date": rec["record_date"],
        "diagnosis": rec["diagnosis"],
        "prescription": rec["prescription"],
        "summary": rec["summary"]
    }

    computed_hash = hash_health_record(record_dict)
    verify_result = blockchain_instance.verify_record_hash(record_id, computed_hash)

    return jsonify({
        "recordId": record_id,
        "verification": verify_result,
        "record": dict(rec)
    }), 200
