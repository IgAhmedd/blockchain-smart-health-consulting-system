import crypto from 'node:crypto';
import { Block, BlockTransaction, BlockchainValidation, VerificationResult } from '../src/types';

export class HealthcareBlockchain {
  private chain: Block[] = [];
  private pendingTransactions: BlockTransaction[] = [];
  private difficulty: number = 2; // Difficulty target: hash must start with "00"
  private originalChainBackup: Block[] = [];

  constructor() {
    this.createGenesisBlock();
  }

  public static sha256(data: string): string {
    return crypto.createHash('sha256').update(data).digest('hex');
  }

  public static hashHealthRecord(record: {
    id: string;
    consultationId: string;
    patientId: string;
    doctorId: string;
    date: string;
    diagnosis: string;
    prescription: string;
    summary: string;
  }): string {
    const rawString = JSON.stringify({
      id: record.id,
      consultationId: record.consultationId,
      patientId: record.patientId,
      doctorId: record.doctorId,
      date: record.date,
      diagnosis: record.diagnosis.trim(),
      prescription: record.prescription.trim(),
      summary: record.summary.trim(),
    });
    return HealthcareBlockchain.sha256(rawString);
  }

  private calculateMerkleRoot(transactions: BlockTransaction[]): string {
    if (transactions.length === 0) {
      return HealthcareBlockchain.sha256('EMPTY_MERKLE_TREE');
    }
    let hashes = transactions.map(tx => tx.txHash || HealthcareBlockchain.sha256(JSON.stringify(tx)));
    while (hashes.length > 1) {
      const nextLevel: string[] = [];
      for (let i = 0; i < hashes.length; i += 2) {
        if (i + 1 < hashes.length) {
          nextLevel.push(HealthcareBlockchain.sha256(hashes[i] + hashes[i + 1]));
        } else {
          nextLevel.push(HealthcareBlockchain.sha256(hashes[i] + hashes[i]));
        }
      }
      hashes = nextLevel;
    }
    return hashes[0];
  }

  public calculateBlockHash(
    index: number,
    previousHash: string,
    timestamp: number,
    merkleRoot: string,
    nonce: number
  ): string {
    return HealthcareBlockchain.sha256(
      `${index}${previousHash}${timestamp}${merkleRoot}${nonce}`
    );
  }

  private createGenesisBlock(): void {
    const timestamp = 1771900000000; // Deterministic academic genesis timestamp
    const genesisTx: BlockTransaction = {
      txHash: HealthcareBlockchain.sha256('GENESIS_TRANSACTION_SMART_HEALTH_BLOCKCHAIN_2026'),
      recordId: 'REC-GENESIS-0000',
      patientId: 'SYS-ROOT',
      doctorId: 'SYS-ADMIN',
      recordHash: HealthcareBlockchain.sha256('HEALTHCARE_BLOCKCHAIN_ROOT_SECURITY_SEED'),
      timestamp,
      action: 'GENESIS_INITIALIZATION',
      payloadSummary: 'Blockchain Smart Health Consulting System Genesis Ledger Initialized',
    };

    const merkleRoot = this.calculateMerkleRoot([genesisTx]);
    let nonce = 0;
    let hash = '';
    const target = '0'.repeat(this.difficulty);

    do {
      nonce++;
      hash = this.calculateBlockHash(0, '0'.repeat(64), timestamp, merkleRoot, nonce);
    } while (!hash.startsWith(target));

    const genesisBlock: Block = {
      index: 0,
      timestamp,
      transactions: [genesisTx],
      previousHash: '0'.repeat(64),
      hash,
      nonce,
      merkleRoot,
      validator: 'SmartHealth-Genesis-Node-01',
    };

    this.chain = [genesisBlock];
    this.saveBackup();
  }

  public getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  public getChain(): Block[] {
    return this.chain;
  }

  public getAllTransactions(): BlockTransaction[] {
    const allTx: BlockTransaction[] = [];
    for (const block of this.chain) {
      allTx.push(...block.transactions);
    }
    return allTx;
  }

  public mineRecord(
    recordId: string,
    patientId: string,
    doctorId: string,
    recordHash: string,
    payloadSummary: string
  ): { block: Block; transaction: BlockTransaction } {
    const timestamp = Date.now();
    const txHash = HealthcareBlockchain.sha256(
      `${recordId}_${patientId}_${doctorId}_${recordHash}_${timestamp}`
    );

    const transaction: BlockTransaction = {
      txHash,
      recordId,
      patientId,
      doctorId,
      recordHash,
      timestamp,
      action: 'HEALTH_RECORD_COMMITTED',
      payloadSummary,
    };

    const blockIndex = this.chain.length;
    const previousBlock = this.getLatestBlock();
    const previousHash = previousBlock.hash;
    const transactions = [transaction];
    const merkleRoot = this.calculateMerkleRoot(transactions);

    let nonce = 0;
    let hash = '';
    const target = '0'.repeat(this.difficulty);

    // Proof of work
    do {
      nonce++;
      hash = this.calculateBlockHash(blockIndex, previousHash, timestamp, merkleRoot, nonce);
    } while (!hash.startsWith(target));

    const newBlock: Block = {
      index: blockIndex,
      timestamp,
      transactions,
      previousHash,
      hash,
      nonce,
      merkleRoot,
      validator: 'SmartHealth-Validator-Core',
    };

    this.chain.push(newBlock);
    this.saveBackup();

    return { block: newBlock, transaction };
  }

  public validateChain(): BlockchainValidation {
    const details = [];
    let isValid = true;
    let brokenBlockIndex: number | undefined = undefined;
    let error: string | undefined = undefined;

    // Check genesis block
    const genesis = this.chain[0];
    const genesisMerkle = this.calculateMerkleRoot(genesis.transactions);
    const genesisCalculatedHash = this.calculateBlockHash(
      0,
      '0'.repeat(64),
      genesis.timestamp,
      genesisMerkle,
      genesis.nonce
    );

    const isGenesisValid = genesisCalculatedHash === genesis.hash;
    details.push({
      index: 0,
      validHash: isGenesisValid,
      validPreviousHash: genesis.previousHash === '0'.repeat(64),
      calculatedHash: genesisCalculatedHash,
      storedHash: genesis.hash,
    });

    if (!isGenesisValid) {
      isValid = false;
      brokenBlockIndex = 0;
      error = 'Genesis block hash mismatch detected.';
    }

    // Check subsequent blocks
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      const merkle = this.calculateMerkleRoot(currentBlock.transactions);
      const calculatedHash = this.calculateBlockHash(
        currentBlock.index,
        currentBlock.previousHash,
        currentBlock.timestamp,
        merkle,
        currentBlock.nonce
      );

      const validHash = calculatedHash === currentBlock.hash;
      const validPreviousHash = currentBlock.previousHash === previousBlock.hash;

      details.push({
        index: i,
        validHash,
        validPreviousHash,
        calculatedHash,
        storedHash: currentBlock.hash,
      });

      if (!validHash || !validPreviousHash) {
        isValid = false;
        if (brokenBlockIndex === undefined) {
          brokenBlockIndex = i;
          error = !validPreviousHash
            ? `Block #${i} broken link: previousHash does not match Block #${i - 1} hash.`
            : `Block #${i} integrity failure: recalculation yields hash mismatch.`;
        }
      }
    }

    return {
      isValid,
      totalBlocks: this.chain.length,
      totalTransactions: this.getAllTransactions().length,
      brokenBlockIndex,
      error,
      checkedAt: new Date().toISOString(),
      details,
    };
  }

  public verifyRecord(
    recordId: string,
    currentRecordData: {
      id: string;
      consultationId: string;
      patientId: string;
      doctorId: string;
      date: string;
      diagnosis: string;
      prescription: string;
      summary: string;
    }
  ): VerificationResult {
    const computedHash = HealthcareBlockchain.hashHealthRecord(currentRecordData);
    let targetTx: BlockTransaction | null = null;
    let foundBlockIndex = -1;

    for (const block of this.chain) {
      for (const tx of block.transactions) {
        if (tx.recordId === recordId) {
          targetTx = tx;
          foundBlockIndex = block.index;
          break;
        }
      }
      if (targetTx) break;
    }

    const chainValidation = this.validateChain();

    if (!targetTx) {
      return {
        recordId,
        verified: false,
        computedHash,
        storedBlockchainHash: 'NOT_FOUND_ON_LEDGER',
        blockIndex: -1,
        txHash: 'N/A',
        blockTimestamp: 0,
        chainIntegrity: chainValidation.isValid,
        tamperDetected: true,
        details: 'Record has not been anchored to the blockchain ledger or does not exist.',
      };
    }

    const hashMatch = targetTx.recordHash === computedHash;
    const isTampered = !hashMatch || !chainValidation.isValid;

    return {
      recordId,
      verified: hashMatch && chainValidation.isValid,
      computedHash,
      storedBlockchainHash: targetTx.recordHash,
      blockIndex: foundBlockIndex,
      txHash: targetTx.txHash,
      blockTimestamp: targetTx.timestamp,
      chainIntegrity: chainValidation.isValid,
      tamperDetected: isTampered,
      details: hashMatch && chainValidation.isValid
        ? `Cryptographic SHA-256 verification successful. Matches ledger in Block #${foundBlockIndex}.`
        : !hashMatch
        ? `Hash mismatch! Current database record SHA-256 (${computedHash.slice(0, 12)}...) differs from immutable blockchain anchor (${targetTx.recordHash.slice(0, 12)}...). Record has been modified!`
        : `Blockchain chain linkage broken at Block #${chainValidation.brokenBlockIndex}.`,
    };
  }

  // Academic Demonstration Methods
  public tamperBlockData(blockIndex: number, fakeRecordHash: string): boolean {
    if (blockIndex <= 0 || blockIndex >= this.chain.length) return false;
    if (this.chain[blockIndex].transactions.length > 0) {
      this.chain[blockIndex].transactions[0].recordHash = fakeRecordHash;
      this.chain[blockIndex].transactions[0].payloadSummary = '[TAMPERED] Fraudulent medical record data';
      // Recalculate merkle root to simulate an attacker altering transaction without recalculating valid PoW
      this.chain[blockIndex].merkleRoot = this.calculateMerkleRoot(this.chain[blockIndex].transactions);
      return true;
    }
    return false;
  }

  private saveBackup(): void {
    this.originalChainBackup = JSON.parse(JSON.stringify(this.chain));
  }

  public restoreBlockchain(): void {
    if (this.originalChainBackup.length > 0) {
      this.chain = JSON.parse(JSON.stringify(this.originalChainBackup));
    }
  }
}

export const globalBlockchain = new HealthcareBlockchain();
