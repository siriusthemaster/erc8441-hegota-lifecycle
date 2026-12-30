import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createPublicClient, http, formatEther, type Hex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

const RPC = 'https://rpc.hegota-devnet-1.ethpandaops.io';
const pub = createPublicClient({ transport: http(RPC, { timeout: 60000 }) });
const chainId = await pub.getChainId();
if (chainId !== 702633016) throw new Error('wrong chain ' + chainId);
const addr = '0x587B60DAab3538D6B97E017086BE4A54c983d302' as Hex;
const dir = '.secrets/run-devnet1-20261230T104116Z/addr-0';
const sink = readFileSync(dir + '/sink.addr', 'utf8').trim() as Hex;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const block = await pub.getBlock();
const base = block.baseFeePerGas ?? 1n;
const tip = 1_000_000n;
const feeCap = (base * 3n + tip).toString();
const build = (args: string[]) => JSON.parse(execFileSync('bin/devnet1frames', args, { encoding: 'utf8' }));

const nonce = await pub.getTransactionCount({ address: addr });
const bal = await pub.getBalance({ address: addr });
const probe = build(['spend', '--lean-seed', dir + '/lean.seed', '--sender', addr, '--to', sink, '--value', '1', '--nonce', String(nonce), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip.toString(), '--state-gas', '250000']);
const margin = 10n ** 12n; // 0.000001 ETH cushion for fee reservation differences
const sweepValue = bal - BigInt(probe.maxFee) - margin;
console.log(JSON.stringify({ nonce, balance: bal.toString(), maxFee: probe.maxFee, sweepValue: sweepValue.toString(), sink }));
if (sweepValue <= 0n) throw new Error('nothing to sweep');
const sweep = build(['spend', '--lean-seed', dir + '/lean.seed', '--sender', addr, '--to', sink, '--value', sweepValue.toString(), '--nonce', String(nonce), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip.toString(), '--state-gas', '250000']);
const hash = await pub.request({ method: 'eth_sendRawTransaction', params: [sweep.raw] } as never) as Hex;
const receipt = await pub.waitForTransactionReceipt({ hash, timeout: 180000, pollingInterval: 3000 });
const rc = await pub.request({ method: 'eth_getTransactionReceipt', params: [hash] } as never) as any;
console.log('sweep', hash, 'status', rc.status, 'gas', parseInt(rc.gasUsed, 16), 'block', parseInt(rc.blockNumber, 16));
console.log('frames', JSON.stringify((rc.frameReceipts ?? []).map((f: any) => ({ status: f.status, gasUsed: parseInt(f.gasUsed, 16), executionGasUsed: parseInt(f.executionGasUsed ?? '0x0', 16), stateGasUsed: parseInt(f.stateGasUsed ?? '0x0', 16) }))));

// ECDSA plain transfer
const nonceE = await pub.getTransactionCount({ address: addr });
const sk = readFileSync(dir + '/stealth.key', 'utf8').trim() as Hex;
const rawTx = await privateKeyToAccount(sk).signTransaction({
  chainId, type: 'eip1559', to: '0x000000000000000000000000000000000000dEaD', value: 1n, nonce: nonceE,
  gas: 60000n, maxFeePerGas: base * 3n + tip, maxPriorityFeePerGas: tip,
});
let plain: any;
try {
  const h = await pub.request({ method: 'eth_sendRawTransaction', params: [rawTx] } as never);
  plain = { rpcReturnedHash: true, tx: h };
} catch (e: any) {
  plain = { rpcReturnedHash: false, error: String(e.details ?? e.shortMessage ?? e.message ?? e).slice(0, 400) };
}
await sleep(24000);
const nonceAfterPlain = await pub.getTransactionCount({ address: addr });
const seen = plain.tx ? await pub.request({ method: 'eth_getTransactionByHash', params: [plain.tx] } as never).catch(() => null) : null;
plain.nonceBefore = nonceE;
plain.nonceAfter = nonceAfterPlain;
plain.seen = !!seen;
plain.accepted = !!seen || nonceAfterPlain !== nonceE;
console.log('ecdsa plain', JSON.stringify(plain));

// ECDSA proof frame
const eframe = build(['ecdsa', '--stealth-key', dir + '/stealth.key', '--sender', addr, '--to', sink, '--value', '1', '--nonce', String(nonceE), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip.toString()]);
let frame: any;
try {
  const h = await pub.request({ method: 'eth_sendRawTransaction', params: [eframe.raw] } as never) as Hex;
  frame = { rpcReturnedHash: true, tx: h, localHash: eframe.hash };
} catch (e: any) {
  frame = { rpcReturnedHash: false, error: String(e.details ?? e.shortMessage ?? e.message ?? e).slice(0, 500), localHash: eframe.hash };
}
await sleep(24000);
const nonceAfterFrame = await pub.getTransactionCount({ address: addr });
if (frame.tx) {
  const frc = await pub.request({ method: 'eth_getTransactionReceipt', params: [frame.tx] } as never).catch(() => null) as any;
  frame.included = !!frc;
  frame.receiptStatus = frc?.status ?? null;
  frame.gasUsed = frc ? parseInt(frc.gasUsed, 16) : null;
  frame.frameStatuses = frc ? (frc.frameReceipts ?? []).map((f: any) => f.status) : null;
  const seenF = await pub.request({ method: 'eth_getTransactionByHash', params: [frame.tx] } as never).catch(() => null);
  frame.seen = !!seenF;
}
frame.nonceBefore = nonceE;
frame.nonceAfter = nonceAfterFrame;
frame.accepted = nonceAfterFrame !== nonceE || frame.receiptStatus === '0x1';
console.log('ecdsa frame', JSON.stringify(frame));

const sinkBal = await pub.getBalance({ address: sink });
const left = await pub.getBalance({ address: addr });
const code = await pub.getCode({ address: addr });
console.log(JSON.stringify({ sink, sinkBalance: formatEther(sinkBal), stealthLeft: formatEther(left), code, nonceFinal: nonceAfterFrame }));
writeFileSync('runs/devnet1-20261230T104116Z/finish.json', JSON.stringify({ sweep: hash, sweepStatus: rc.status, sweepGas: parseInt(rc.gasUsed, 16), sweepBlock: parseInt(rc.blockNumber, 16), frames: rc.frameReceipts, plain, frame, sink, sinkBalanceWei: sinkBal.toString(), stealthLeftWei: left.toString(), code }, null, 2));
