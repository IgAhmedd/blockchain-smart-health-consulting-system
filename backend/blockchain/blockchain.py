import hashlib
import time
import json
from .transaction import Transaction

class Block:
    def __init__(self, index, transactions, previous_hash, timestamp=None, nonce=0, validator="SmartHealth-Validator-Node-01"):
        self.index = index
        self.transactions = transactions
        self.previous_hash = previous_hash
        self.timestamp = timestamp if timestamp is not None else int(time.time() * 1000)
        self.nonce = nonce
        self.validator = validator
        self.merkle_root = self.calculate_merkle_root()
        self.hash = self.calculate_hash()

    def calculate_merkle_root(self):
        if not self.transactions:
            return hashlib.sha256(b"EMPTY_MERKLE_TREE").hexdigest()
        
        hashes = [tx.get("txHash") if isinstance(tx, dict) else tx.tx_hash for tx in self.transactions]
        while len(hashes) > 1:
            next_level = []
            for i in range(0, len(hashes), 2):
                if i + 1 < len(hashes):
                    combined = hashes[i] + hashes[i + 1]
                else:
                    combined = hashes[i] + hashes[i]
                next_level.append(hashlib.sha256(combined.encode("utf-8")).hexdigest())
            hashes = next_level
        return hashes[0]

    def calculate_hash(self):
        raw = f"{self.index}{self.previous_hash}{self.timestamp}{self.merkle_root}{self.nonce}"
        return hashlib.sha256(raw.encode("utf-8")).hexdigest()

    def to_dict(self):
        return {
            "index": self.index,
            "timestamp": self.timestamp,
            "transactions": [tx if isinstance(tx, dict) else tx.to_dict() for tx in self.transactions],
            "previousHash": self.previous_hash,
            "hash": self.hash,
            "nonce": self.nonce,
            "merkleRoot": self.merkle_root,
            "validator": self.validator
        }

class Blockchain:
    def __init__(self, difficulty=2):
        self.difficulty = difficulty
        self.chain = []
        self.create_genesis_block()

    def create_genesis_block(self):
        genesis_tx = {
            "txHash": hashlib.sha256(b"GENESIS_TRANSACTION_SMART_HEALTH_BLOCKCHAIN_2026").hexdigest(),
            "recordId": "REC-GENESIS-0000",
            "patientId": "SYS-ROOT",
            "doctorId": "SYS-ADMIN",
            "recordHash": hashlib.sha256(b"HEALTHCARE_BLOCKCHAIN_ROOT_SECURITY_SEED").hexdigest(),
            "timestamp": 1771900000000,
            "action": "GENESIS_INITIALIZATION",
            "payloadSummary": "Smart Health Blockchain Genesis Ledger Initialized"
        }
        genesis_block = Block(0, [genesis_tx], "0" * 64, timestamp=1771900000000)
        self.mine_block(genesis_block)
        self.chain.append(genesis_block)

    def get_latest_block(self):
        return self.chain[-1]

    def mine_block(self, block):
        target = "0" * self.difficulty
        while not block.hash.startswith(target):
            block.nonce += 1
            block.hash = block.calculate_hash()
        return block

    def add_record(self, record_id, patient_id, doctor_id, record_hash, payload_summary):
        tx = Transaction(record_id, patient_id, doctor_id, record_hash, payload_summary)
        prev_block = self.get_latest_block()
        new_block = Block(
            index=len(self.chain),
            transactions=[tx.to_dict()],
            previous_hash=prev_block.hash
        )
        mined_block = self.mine_block(new_block)
        self.chain.append(mined_block)
        return mined_block, tx

    def validate_chain(self):
        for i in range(1, len(self.chain)):
            current = self.chain[i]
            prev = self.chain[i - 1]

            # 1. Check previous hash reference
            if current.previous_hash != prev.hash:
                return {
                    "isValid": False,
                    "brokenBlockIndex": i,
                    "error": f"Block #{i} previous_hash does not match Block #{i - 1} hash."
                }

            # 2. Recalculate hash
            if current.hash != current.calculate_hash():
                return {
                    "isValid": False,
                    "brokenBlockIndex": i,
                    "error": f"Block #{i} hash integrity mismatch (data was tampered)."
                }

            # 3. Check proof of work
            if not current.hash.startswith("0" * self.difficulty):
                return {
                    "isValid": False,
                    "brokenBlockIndex": i,
                    "error": f"Block #{i} does not satisfy proof-of-work difficulty."
                }

        return {
            "isValid": True,
            "totalBlocks": len(self.chain),
            "error": None
        }

    def verify_record_hash(self, record_id, computed_hash):
        for block in self.chain:
            for tx in block.transactions:
                tx_dict = tx if isinstance(tx, dict) else tx.to_dict()
                if tx_dict.get("recordId") == record_id:
                    matched = tx_dict.get("recordHash") == computed_hash
                    chain_check = self.validate_chain()
                    return {
                        "verified": matched and chain_check["isValid"],
                        "storedHash": tx_dict.get("recordHash"),
                        "computedHash": computed_hash,
                        "blockIndex": block.index,
                        "txHash": tx_dict.get("txHash"),
                        "chainValid": chain_check["isValid"]
                    }
        return {"verified": False, "error": "Record not found on blockchain"}
