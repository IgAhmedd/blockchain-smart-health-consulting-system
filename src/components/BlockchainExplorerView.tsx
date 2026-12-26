import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw, 
  ArrowRight, 
  Lock, 
  Unlock, 
  Layers, 
  Search, 
  Database,
  Check,
  RotateCcw,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Block, BlockTransaction, BlockchainValidation, HealthRecord, VerificationResult } from '../types';

interface BlockchainExplorerProps {
  blocks: Block[];
  transactions: BlockTransaction[];
  healthRecords: HealthRecord[];
  onValidateChain: () => Promise<BlockchainValidation>;
  onVerifyRecord: (recordId: string) => Promise<VerificationResult | null>;
  onTamperRecord: (recordId: string, fakeDiagnosis: string) => Promise<any>;
  onTamperBlock: (blockIndex: number) => Promise<any>;
  onRestoreBlockchain: () => Promise<any>;
}

export const BlockchainExplorerView: React.FC<BlockchainExplorerProps> = ({
  blocks,
  transactions,
  healthRecords,
  onValidateChain,
  onVerifyRecord,
  onTamperRecord,
  onTamperBlock,
  onRestoreBlockchain,
}) => {
  const [selectedBlock, setSelectedBlock] = useState<Block | null>(null);
  const [validationResult, setValidationResult] = useState<BlockchainValidation | null>(null);
  const [validating, setValidating] = useState(false);

  // Verifier tool state
  const [searchRecordId, setSearchRecordId] = useState(healthRecords[0]?.id || 'REC-1001');
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [verifying, setVerifying] = useState(false);

  // Tamper demo state
  const [tamperStatus, setTamperStatus] = useState<string>('');
  const [tampering, setTampering] = useState(false);

  useEffect(() => {
    if (blocks.length > 0 && !selectedBlock) {
      setSelectedBlock(blocks[blocks.length - 1]);
    }
  }, [blocks]);

  const handleValidate = async () => {
    setValidating(true);
    try {
      const res = await onValidateChain();
      setValidationResult(res);
      if (res.isValid) {
        try {
          confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
        } catch (e) {}
      }
    } finally {
      setValidating(false);
    }
  };

  const handleVerify = async () => {
    if (!searchRecordId) return;
    setVerifying(true);
    try {
      const res = await onVerifyRecord(searchRecordId);
      setVerificationResult(res);
    } finally {
      setVerifying(false);
    }
  };

  const handleSimulateTamperRecord = async () => {
    if (!searchRecordId) return;
    setTampering(true);
    try {
      await onTamperRecord(
        searchRecordId,
        '[TAMPERED FORGERY] Unauthorized diagnosis altered in SQLite without physician sign-off'
      );
      setTamperStatus(`Modified record ${searchRecordId} in database. Now click 'Run Cryptographic Verification' to see how SHA-256 catches the forgery!`);
      // Automatically re-verify to show failure
      const res = await onVerifyRecord(searchRecordId);
      setVerificationResult(res);
    } finally {
      setTampering(false);
    }
  };

  const handleSimulateTamperBlock = async (blockIndex: number) => {
    setTampering(true);
    try {
      await onTamperBlock(blockIndex);
      setTamperStatus(`Tampered transaction payload in Block #${blockIndex}. Now click 'Validate Entire Chain Integrity' to observe blockchain consensus failure!`);
      const res = await onValidateChain();
      setValidationResult(res);
    } finally {
      setTampering(false);
    }
  };

  const handleRestore = async () => {
    setTampering(true);
    try {
      await onRestoreBlockchain();
      setTamperStatus('Blockchain ledger and database records successfully restored to authentic cryptographic state!');
      const res = await onValidateChain();
      setValidationResult(res);
      if (searchRecordId) {
        const vRes = await onVerifyRecord(searchRecordId);
        setVerificationResult(vRes);
      }
    } finally {
      setTampering(false);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Explorer Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>LIVE SHA-256 PROOF-OF-WORK LEDGER</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Smart Health Blockchain Explorer
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Inspect block headers, Merkle roots, previous hash linkages, and run live cryptographic verification and tamper-detection demonstrations.
            </p>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              id="btn-validate-chain"
              onClick={handleValidate}
              disabled={validating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/25"
            >
              <RefreshCw className={`w-4 h-4 ${validating ? 'animate-spin' : ''}`} />
              <span>Validate Chain Integrity</span>
            </button>

            <button
              onClick={handleRestore}
              disabled={tampering}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all"
            >
              <RotateCcw className="w-4 h-4 text-emerald-400" />
              <span>Reset & Restore</span>
            </button>
          </div>
        </div>
      </div>

      {/* Academic Demonstration Alert / Status Box */}
      {tamperStatus && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/80 text-amber-200 text-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>{tamperStatus}</span>
          </div>
          <button
            onClick={() => setTamperStatus('')}
            className="text-amber-400 hover:text-white font-bold"
          >
            &times;
          </button>
        </div>
      )}

      {/* Chain Validation Result Banner */}
      {validationResult && (
        <div className={`p-5 rounded-2xl border ${
          validationResult.isValid
            ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
            : 'bg-red-950/40 border-red-800 text-red-300'
        }`}>
          <div className="flex items-start gap-3">
            {validationResult.isValid ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-white">
                {validationResult.isValid
                  ? `✓ All ${validationResult.totalBlocks} Blocks Cryptographically Validated!`
                  : `⚠ Blockchain Consensus Validation Failed at Block #${validationResult.brokenBlockIndex}`}
              </h3>
              <p className="text-xs text-slate-300">
                {validationResult.isValid
                  ? `All previousHash references match preceding blocks, Merkle roots match transactions, and SHA-256 hashes start with the Proof-of-Work difficulty target ("00").`
                  : validationResult.error}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VISUAL BLOCKCHAIN HORIZONTAL CHAIN */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <span>Visual Block Chain & Cryptographic Linkage</span>
            </h2>
            <p className="text-xs text-slate-400">
              Click any block to inspect its header, Merkle tree, and transaction anchors.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-800">
            Chain Height: {blocks.length} Blocks
          </span>
        </div>

        {/* Horizontal Block Carousel / Chain */}
        <div className="overflow-x-auto pb-4 pt-1">
          <div className="flex items-stretch gap-4 min-w-max">
            {blocks.map((block, idx) => {
              const isSelected = selectedBlock?.index === block.index;
              const isGenesis = block.index === 0;

              return (
                <div key={block.index} className="flex items-center gap-4">
                  {/* Block Card */}
                  <div
                    id={`block-card-${block.index}`}
                    onClick={() => setSelectedBlock(block)}
                    className={`w-72 rounded-2xl p-5 cursor-pointer transition-all duration-200 border text-xs font-mono relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-400 shadow-xl shadow-cyan-500/10 ring-2 ring-cyan-500/30'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="space-y-3">
                      {/* Block Top Row */}
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                          isGenesis
                            ? 'bg-amber-950 text-amber-300 border border-amber-800'
                            : 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                        }`}>
                          {isGenesis ? 'GENESIS BLOCK #0' : `BLOCK #${block.index}`}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          Nonce: <strong className="text-slate-300">{block.nonce}</strong>
                        </span>
                      </div>

                      {/* Current Hash */}
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-500 font-sans font-semibold">BLOCK HASH (SHA-256):</span>
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-[10px] text-cyan-300 truncate">
                          {block.hash}
                        </div>
                      </div>

                      {/* Previous Hash Link */}
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-500 font-sans font-semibold">PREVIOUS HASH:</span>
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-[10px] text-slate-400 truncate">
                          {block.previousHash}
                        </div>
                      </div>

                      {/* Transactions Count */}
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                        <span>Transactions:</span>
                        <span className="text-white font-bold">{block.transactions.length} Anchored</span>
                      </div>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="mt-3 pt-2 text-[10px] text-cyan-400 flex items-center justify-between">
                      <span>Click to inspect details</span>
                      <span>&rarr;</span>
                    </div>
                  </div>

                  {/* Cryptographic Link Arrow between blocks */}
                  {idx < blocks.length - 1 && (
                    <div className="flex flex-col items-center justify-center text-cyan-400 shrink-0">
                      <div className="text-[9px] font-mono text-slate-500 uppercase tracking-tighter">prevHash</div>
                      <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-500 to-slate-700"></div>
                      <ArrowRight className="w-4 h-4 text-cyan-400 -ml-1" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Block Detailed Inspector */}
      {selectedBlock && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-white">
                  Block #{selectedBlock.index} Inspector
                </span>
                {selectedBlock.index === 0 && (
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 font-mono">
                    Genesis Root
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                Timestamp: {new Date(selectedBlock.timestamp).toLocaleString()} • Validator: {selectedBlock.validator}
              </p>
            </div>

            {selectedBlock.index > 0 && (
              <button
                onClick={() => handleSimulateTamperBlock(selectedBlock.index)}
                className="px-3.5 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/60 text-red-300 border border-red-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Tamper this block's transaction payload to demonstrate cryptographic chain breakage"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                <span>Simulate Tampering This Block</span>
              </button>
            )}
          </div>

          {/* Block Technical Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-500 font-sans font-semibold">Current Block SHA-256 Hash:</span>
              <p className="text-cyan-300 break-all text-[11px] font-bold">{selectedBlock.hash}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-500 font-sans font-semibold">Previous Block Hash:</span>
              <p className="text-slate-300 break-all text-[11px]">{selectedBlock.previousHash}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-500 font-sans font-semibold">Merkle Root:</span>
              <p className="text-purple-300 break-all text-[11px]">{selectedBlock.merkleRoot}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-500 font-sans font-semibold">Mining Proof-of-Work Nonce:</span>
              <p className="text-emerald-300 text-base font-bold">{selectedBlock.nonce} iterations (Target: "00...")</p>
            </div>
          </div>

          {/* Encapsulated Transactions */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-200">
              Encapsulated Block Transactions ({selectedBlock.transactions.length})
            </h3>

            <div className="space-y-2.5">
              {selectedBlock.transactions.map((tx, idx) => (
                <div
                  key={tx.txHash || idx}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 text-xs font-mono space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-400">
                    <span className="text-cyan-400 font-bold">TX #{idx + 1}: {tx.action}</span>
                    <span className="text-[11px]">{new Date(tx.timestamp).toLocaleString()}</span>
                  </div>

                  <p className="text-slate-200 font-sans text-[11px]">
                    Payload: {tx.payloadSummary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-slate-400 pt-1">
                    <div className="truncate">
                      <span className="text-slate-500">Record Ref: </span>
                      <span className="text-white">{tx.recordId}</span>
                    </div>
                    <div className="truncate">
                      <span className="text-slate-500">Tx Hash: </span>
                      <span className="text-slate-300">{tx.txHash}</span>
                    </div>
                    <div className="col-span-full break-all">
                      <span className="text-slate-500">Health Record SHA-256 Digest: </span>
                      <span className="text-cyan-300">{tx.recordHash}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TWO INTERACTIVE LAB TOOLS: HEALTH RECORD VERIFIER & TAMPER LAB */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lab Tool 1: Health Record Cryptographic Verifier */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span>Health Record Cryptographic Verifier</span>
            </h3>
            <p className="text-xs text-slate-400">
              Compute real-time SHA-256 fingerprint from SQLite and match against immutable Blockchain ledger.
            </p>
          </div>

          {/* Record Selector */}
          <div className="space-y-3 text-xs">
            <label className="text-slate-300 font-semibold">Select Health Record to Audit:</label>
            <div className="flex gap-2">
              <select
                aria-label="Select Health Record to Audit"
                value={searchRecordId}
                onChange={(e) => setSearchRecordId(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 text-xs outline-none focus:border-cyan-500"
              >
                {healthRecords.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} - {r.patientName} ({r.diagnosis.slice(0, 32)}...)
                  </option>
                ))}
              </select>
              <button
                id="btn-run-verify"
                onClick={handleVerify}
                disabled={verifying}
                className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0 transition-colors"
              >
                {verifying ? 'Checking...' : 'Verify on Chain'}
              </button>
            </div>
          </div>

          {/* Live Verification Proof Output */}
          {verificationResult && (
            <div className="space-y-3 pt-2 text-xs font-mono animate-in fade-in">
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                verificationResult.verified && !verificationResult.tamperDetected
                  ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                  : 'bg-red-950/40 border-red-800 text-red-300'
              }`}>
                {verificationResult.verified && !verificationResult.tamperDetected ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-bold text-sm">
                    {verificationResult.verified && !verificationResult.tamperDetected
                      ? '✓ Blockchain Authenticity Confirmed'
                      : '⚠ Verification Failed: Record Modified / Tampered!'}
                  </div>
                  <p className="text-[11px] font-sans text-slate-300 pt-0.5">
                    {verificationResult.details}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-[11px]">
                <div className="break-all">
                  <span className="text-slate-500">Live Database Computed Hash: </span>
                  <p className="text-slate-200">{verificationResult.computedHash}</p>
                </div>
                <div className="break-all">
                  <span className="text-slate-500">Immutable Blockchain Stored Hash: </span>
                  <p className="text-cyan-300">{verificationResult.storedBlockchainHash}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lab Tool 2: Academic Tampering Demonstration */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Academic Tamper Simulation Laboratory</span>
            </h3>
            <p className="text-xs text-slate-400">
              Demonstrate to academic examiners how unauthorized modifications are mathematically caught.
            </p>
          </div>

          <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
            <p>
              In this experiment, you simulate a malicious database injection that alters diagnosis notes or prescription dosages in SQLite.
            </p>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">Target Record: {searchRecordId}</span>
                <span className="text-[10px] text-amber-400 font-mono">Simulate Cyber Forgery</span>
              </div>

              <button
                id="btn-tamper-record"
                onClick={handleSimulateTamperRecord}
                disabled={tampering}
                className="w-full py-2.5 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-800 font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <Unlock className="w-4 h-4 text-red-400" />
                <span>Tamper Database Record & Trigger Verification Check</span>
              </button>

              <button
                onClick={handleRestore}
                disabled={tampering}
                className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                <span>Restore Authentic Database Record</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Global Blockchain Transactions Table */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Immutable Blockchain Ledger Transactions ({transactions.length})</span>
          </h3>
          <span className="text-xs text-slate-500 font-mono">Consensus: Proof of Work</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="p-3">Block #</th>
                <th className="p-3">Action</th>
                <th className="p-3">Record ID</th>
                <th className="p-3">SHA-256 Digest</th>
                <th className="p-3">Tx Hash</th>
                <th className="p-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300 text-[11px]">
              {transactions.map((tx, i) => (
                <tr key={tx.txHash || i} className="hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-cyan-400">Block #{tx.blockIndex ?? 0}</td>
                  <td className="p-3 font-sans text-slate-200">{tx.action}</td>
                  <td className="p-3 text-white font-bold">{tx.recordId}</td>
                  <td className="p-3 text-cyan-300 truncate max-w-xs">{tx.recordHash}</td>
                  <td className="p-3 text-slate-400 truncate max-w-xs">{tx.txHash}</td>
                  <td className="p-3 text-slate-400">{new Date(tx.timestamp).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
