import time
import hashlib
import json

class Transaction:
    def __init__(self, record_id, patient_id, doctor_id, record_hash, payload_summary="Health Record Committed", action="HEALTH_RECORD_COMMITTED"):
        self.record_id = record_id
        self.patient_id = patient_id
        self.doctor_id = doctor_id
        self.record_hash = record_hash
        self.payload_summary = payload_summary
        self.action = action
        self.timestamp = int(time.time() * 1000)
        self.tx_hash = self.calculate_hash()

    def calculate_hash(self):
        raw = f"{self.record_id}_{self.patient_id}_{self.doctor_id}_{self.record_hash}_{self.timestamp}"
        return hashlib.sha256(raw.encode("utf-8")).hexdigest()

    def to_dict(self):
        return {
            "txHash": self.tx_hash,
            "recordId": self.record_id,
            "patientId": self.patient_id,
            "doctorId": self.doctor_id,
            "recordHash": self.record_hash,
            "timestamp": self.timestamp,
            "action": self.action,
            "payloadSummary": self.payload_summary
        }
