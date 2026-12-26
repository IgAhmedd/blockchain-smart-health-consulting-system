import hashlib
import json

def hash_health_record(record_dict):
    """
    Generates a deterministic SHA-256 hash from a health record structure.
    Medical records should never be stored in plaintext on public blockchain nodes.
    Instead, this SHA-256 cryptographic fingerprint is anchored to the chain.
    """
    payload = {
        "id": record_dict.get("id"),
        "consultationId": record_dict.get("consultationId"),
        "patientId": record_dict.get("patientId"),
        "doctorId": record_dict.get("doctorId"),
        "date": str(record_dict.get("date")),
        "diagnosis": str(record_dict.get("diagnosis", "")).strip(),
        "prescription": str(record_dict.get("prescription", "")).strip(),
        "summary": str(record_dict.get("summary", "")).strip(),
    }
    raw_json = json.dumps(payload, sort_keys=True)
    return hashlib.sha256(raw_json.encode("utf-8")).hexdigest()
