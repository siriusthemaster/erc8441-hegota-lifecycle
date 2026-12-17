# SLH-DSA-SHA2-128s corpus and hegota-devnet-0 txpool test

Measured 15 December 2026 on the public hegota-devnet-0 RPC by Sirius. Research data, no independent review.

## What is here

| Path | Content |
| --- | --- |
| `cases/cases8141.txt` | 38 SLH-DSA-SHA2-128s cases: 32 valid signatures (4 keys, 8 messages each) and 6 negative cases (bit flips in the signature, the message or the key, and a proof one byte short or long). One line per case: `name expected_valid input`. `input` is the EIP-8141 proof frame input `pk (32 B) \| msg (32 B) \| sig (7,856 B)`. The same file is already public in [siriusthemaster/pq-measure](https://github.com/siriusthemaster/pq-measure/blob/main/eip8141/cases8141.txt) (`eip8141/cases8141.txt`), byte for byte |
| `scripts/noble_xcheck.mjs` | Cross-check of every case with an independent implementation, `@noble/post-quantum` 0.8.0 |
| `txpool/signed_txs.jsonl` | The 152 signed frame transactions that were sent: 38 cases at 4 validation prefix budgets (100,000, 300,000, 1,043,100 and 2,000,000), all at nonce 0, signed by the throwaway devnet account 0xdBfd48Cb91088C47e6D8c13fD49D9a567Ab19305 |
| `txpool/responses.jsonl` | The raw JSON-RPC answer of the public RPC to each of the 152 sends |
| `txpool/txpool_results.csv` | One row per send: case, expected validity, prefix budget, proof frame limit, tx hash, Dora link, proxy answer, included or not |
| `scripts/summarize.py` | Offline summary of the responses and the CSV (no network) |
| `scripts/gen_signed_txs_test.go` | The generator of `signed_txs.jsonl`, a Go test file for the go-ethereum hegota-devnet-0 branch |
| `scripts/send_all.py` | The sender: `eth_sendRawTransaction` for each signed tx, 0.4 s apart. Devnet only |
| `results/summary.txt` | Output of `scripts/summarize.py` on the files in this folder |

No private key is in this folder. The signed transactions carry signatures only.

## Corpus cross-check

```sh
npm install @noble/post-quantum@0.8.0
node scripts/noble_xcheck.mjs
```

Result: with the layout `pk | msg | sig`, noble agrees with the expected result on 38 of 38 cases (32 valid, 6 negative). The other two layouts agree only on the 6 negative cases, which confirms the layout.

Stored output (local run, 17 December 2026, node v22.23.2, @noble/post-quantum 0.8.0): [../../runs/20261217T180045Z-noble-xcheck](../../runs/20261217T180045Z-noble-xcheck), `output.txt` with the three lines and `versions.txt` with the tool versions, package integrity hashes and the sha256 of `cases/cases8141.txt` and the script.

## Txpool test

Frame transaction: `[secp256k1 PROOF 3,100, SLH-DSA PROOF (contract verifier, limit L), VERIFY approve 40,000, SENDER 30,000]`. The validation prefix budget is `L + 43,100`. The SLH-DSA contract verifier is the glaux-eth/slh-dsa-verifier runtime pinned at 38548a5, deployed on hegota-devnet-0 at 0x73C3eF2D1e73b5e55aF266015F30A8333AFa25BD.

The public RPC (https://rpc.hegota-devnet-0.ethpandaops.io, chain id 705632405) is a load balanced proxy over 23 upstream nodes of 7 execution clients: geth, reth, nethermind, erigon, besu, ethrex and nimbus-eth1.

```sh
python3 scripts/summarize.py
```

| Prefix budget | L | Sends | Included on chain | Result |
| --- | ---: | ---: | ---: | --- |
| 100,000 | 56,900 | 38 | 0 | 37 rejected by the proxy. 1 send (valid-k1-m7) got a tx hash back, but the hash was not found by `eth_getTransactionByHash` and the sender nonce did not move |
| 300,000 | 256,900 | 38 | 0 | 38 rejected |
| 1,043,100 | 1,000,000 | 38 | 0 | 38 rejected |
| 2,000,000 | 1,956,900 | 38 | 0 | 38 rejected |

At 300,000, 1,043,100 and 2,000,000, 27 of the 38 answers per budget carry the per upstream errors, and in each of those answers every one of the 7 clients rejects the transaction for exceeding its verification gas budget (besu rejects it because the verifier of proof frame 1 is not a protocol verifier). The other 11 answers per budget carry only the top level error `txErrorVerifyGasExceeded`, without the upstream list. The answers at 100,000 carry no upstream list either.

Client rejection text at 300,000 and above:

| Client | Error |
| --- | --- |
| geth | frame validation prefix exceeds gas limit |
| reth | EIP-8141 public mempool policy: verification gas budget exceeded |
| nethermind | frame transaction validation prefix exceeds the node verification budget |
| erigon | INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit |
| ethrex | Frame transaction proof frames exceed MAX_VERIFY_GAS |
| besu | Frame transaction violates the transaction pool policy (the verifier of proof frame 1 is not a protocol verifier) |
| nimbus-eth1 | eth_sendRawTransaction raised an exception, data txErrorVerifyGasExceeded |

So none of the 152 was included on chain: no SLH-DSA frame transaction of this corpus entered the public mempool or a block, at any budget up to 2,000,000.

## Reproduce the sends (optional, devnet only)

The signed transactions are included, so a resend needs no key:

```sh
python3 scripts/send_all.py txpool/signed_txs.jsonl /tmp/resend.jsonl
python3 scripts/summarize.py
```

A resend can differ from the recorded answers, because the devnet and its client versions change. The recorded answers are the ones of 15 December 2026.

To rebuild the signed transactions, copy `scripts/gen_signed_txs_test.go` into `core/txpool/framepool/` of go-ethereum branch `hegota-devnet-0` at 8baec94eeeb3e0052f663eb385aa48f63c408c01 (it uses the test helpers of `simulate_test.go` there) and run it with a fresh devnet key:

```sh
PQM_KEYFILE=<fresh key file> PQM_EXPECT_ADDR=<its address> PQM_NONCE=0 \
PQM_VERIFIER=0x73C3eF2D1e73b5e55aF266015F30A8333AFa25BD \
PQM_CASES=<path>/cases/cases8141.txt PQM_OUT=/tmp/signed_txs.jsonl \
go test ./core/txpool/framepool -run TestPQMeasurePublicAll -v
```

With another key the signatures and hashes differ; the frame layout and the budgets are the same.

## Limits

- One sender, one nonce (0), one day, one devnet.
- The proxy reports upstream errors only for part of the sends, so "all 7 clients" is shown directly for 27 of 38 sends per budget at 300,000 and above.
- The public network has fixed caps, so the budgets are a sweep of the transaction's prefix budget, not a change of the node cap.
- Only the SLH-DSA-SHA2-128s contract verifier is tested here.

## License

MIT, see the [LICENSE](../../LICENSE) file of this repository.
