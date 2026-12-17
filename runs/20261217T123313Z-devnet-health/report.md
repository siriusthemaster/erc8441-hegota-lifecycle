# Devnet health check, run 20261217T123313Z

Read only: JSON-RPC reads against https://rpc.hegota-devnet-0.ethpandaops.io, no key, no transaction. All values are devnet, as answered at 2026-12-17T12:33:13Z.

- chain id: 705632405 (expected 705632405, ok)
- latest block: 21910 (timestamp 1797510792, 1 s old when asked), hash 0x1f3680e6674ff95ccd3b7971addeb1dadec5d7e5d76efb07d4cb7209c9e0cba5
- eth_syncing: false; eth_gasPrice: 2000000007 wei
- web3_clientVersion without directive: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5 (upstream https://rpc-lighthouse-erigon-1.srv.hegota-devnet-0.ethpandaops.io)
- funder 0xcA9e069b0CbDd9243D7A6f759f7A6b56436A3e8B: balance 6.002187 ETH devnet (6002187261693390186 wei), nonce latest 83, pending 83 (nothing pending)

| client | upstream (eRPC header) | web3_clientVersion | eth_blockNumber | head read first minus this (negative: this node is newer) |
|---|---|---|---:|---:|
| geth | https://rpc-prysm-geth-1.srv.hegota-devnet-0.ethpandaops.io | Geth/v1.17.12-unstable-cdc57cb5-20261215/linux-amd64/go1.27.5 | 21910 | 0 |
| besu | https://rpc-prysm-besu-1.srv.hegota-devnet-0.ethpandaops.io | besu/v26.12-develop-fb840c4/linux-x86_64/openjdk-java-25 | 21910 | 0 |
| nethermind | https://rpc-ethlambda-nethermind-1.srv.hegota-devnet-0.ethpandaops.io | Nethermind/v2.4.0-preview+21bb37f3-f/linux-x64/dotnet11.0.0 | 21910 | 0 |
| erigon | https://rpc-lighthouse-erigon-1.srv.hegota-devnet-0.ethpandaops.io | erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5 | 21910 | 0 |
| reth | https://rpc-prysm-reth-1.srv.hegota-devnet-0.ethpandaops.io | reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu | 21910 | 0 |
| ethrex | https://rpc-ethlambda-ethrex-1.srv.hegota-devnet-0.ethpandaops.io | ethrex/v33.0.0-hegota-devnet-0-0972f6abe56973b7289955389346fa4cb6d45eec/x86_64-unknown-linux-gnu/rustc-v1.102.0-nightly | 21910 | 0 |
| nimbusel | https://rpc-silver-nimbusel-1.srv.hegota-devnet-0.ethpandaops.io | Nimbus/v0.4.5-2bf755e8/linux-amd64/Nim-2.2.14 | 21910 | 0 |

One upstream per client, the one the balancer picked for the pattern `*-<client>-1*`; other nodes of the same client are not asked.
