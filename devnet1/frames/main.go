// devnet1frames builds signed EIP-8141 frame transactions for the ERC-8441 stealth
// lifecycle on hegota-devnet-1. It never sends. Keys are read from files and not printed.
//
//   devnet1frames pubkey <lean-seed-file>
//   devnet1frames setkey  --stealth-key F --lean-seed F --nonce N --chain-id C --fee-cap WEI --tip WEI
//   devnet1frames spend   --lean-seed F --sender ADDR --to ADDR --value WEI --nonce N --chain-id C --fee-cap WEI --tip WEI [--state-gas N]
//   devnet1frames ecdsa   --stealth-key F --sender ADDR --to ADDR --value WEI --nonce N --chain-id C --fee-cap WEI --tip WEI
package main

import (
	"crypto/ecdsa"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"math/big"
	"os"
	"strings"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/holiman/uint256"

	"github.com/ethpandaops/spamoor/txtypes"
	"github.com/ethpandaops/spamoor/txtypes/leansphincs"
)

func readHexFile(path string) []byte {
	raw, err := os.ReadFile(path)
	if err != nil {
		fatal(err)
	}
	b, err := hex.DecodeString(strings.TrimPrefix(strings.TrimSpace(string(raw)), "0x"))
	if err != nil {
		fatal(err)
	}
	return b
}

func fatal(err error) {
	fmt.Fprintln(os.Stderr, err)
	os.Exit(1)
}

func mustBig(s string) *big.Int {
	v, ok := new(big.Int).SetString(s, 10)
	if !ok {
		fatal(fmt.Errorf("bad integer %q", s))
	}
	return v
}

type out struct {
	Raw       string `json:"raw"`
	Hash      string `json:"hash"`
	Sender    string `json:"sender"`
	Nonce     uint64 `json:"nonce"`
	MaxGas    uint64 `json:"maxGas"`
	MaxFee    string `json:"maxFee"`
	PublicKey string `json:"publicKey,omitempty"`
	Frames    int    `json:"frames"`
	Mempool   string `json:"mempool"`
}

func emit(tx *txtypes.FrameTx, pk string) {
	if err := tx.DeriveMaxFee(); err != nil {
		fatal(err)
	}
	if err := tx.ValidatePayload(); err != nil {
		fatal(err)
	}
	if err := tx.VerifyProofs(); err != nil {
		fatal(err)
	}
	mempool := "ok"
	if err := tx.ValidateMempoolPrefix(); err != nil {
		mempool = err.Error()
	}
	wrapped := txtypes.NewTx(tx)
	raw, err := wrapped.MarshalBinary()
	if err != nil {
		fatal(err)
	}
	o := out{
		Raw:       "0x" + hex.EncodeToString(raw),
		Hash:      wrapped.Hash().Hex(),
		Sender:    tx.Sender.Hex(),
		Nonce:     tx.NonceSeq,
		MaxGas:    tx.MaxGas(),
		MaxFee:    tx.Fees.MaxFee.ToBig().String(),
		PublicKey: pk,
		Frames:    len(tx.Frames),
		Mempool:   mempool,
	}
	enc := json.NewEncoder(os.Stdout)
	if err := enc.Encode(o); err != nil {
		fatal(err)
	}
}

func leanKey(path string) *leansphincs.Key {
	seed := readHexFile(path)
	if len(seed) != 32 {
		fatal(fmt.Errorf("lean seed must be 32 bytes, got %d", len(seed)))
	}
	key, err := leansphincs.NewKey(seed)
	if err != nil {
		fatal(err)
	}
	return key
}

func fees(feeCap, tip string) txtypes.FrameFees {
	return txtypes.FrameFees{
		GasFeeCap: uint256.MustFromBig(mustBig(feeCap)),
		GasTipCap: uint256.MustFromBig(mustBig(tip)),
	}
}

func main() {
	if len(os.Args) < 2 {
		fatal(fmt.Errorf("usage: devnet1frames pubkey|setkey|spend|ecdsa"))
	}
	switch os.Args[1] {
	case "pubkey":
		if len(os.Args) != 3 {
			fatal(fmt.Errorf("usage: devnet1frames pubkey <lean-seed-file>"))
		}
		key := leanKey(os.Args[2])
		pk := key.PublicKey()
		fmt.Printf("{\"pk\":\"0x%x\",\"keccakPk\":\"%s\"}\n", pk[:], crypto.Keccak256Hash(pk[:]).Hex())
	case "setkey":
		fs := flag.NewFlagSet("setkey", flag.ExitOnError)
		stealth := fs.String("stealth-key", "", "stealth secp256k1 key file")
		seed := fs.String("lean-seed", "", "lean seed file")
		nonce := fs.Uint64("nonce", 0, "sender nonce")
		chainID := fs.String("chain-id", "702633016", "chain id")
		feeCap := fs.String("fee-cap", "1000000000", "max fee per gas wei")
		tip := fs.String("tip", "1000000", "tip wei")
		execGas := fs.Uint64("setkey-exec", 250000, "set-key execution gas")
		stateGas := fs.Uint64("setkey-state", 800000, "set-key state gas")
		_ = fs.Parse(os.Args[2:])
		skBytes := readHexFile(*stealth)
		sk, err := crypto.ToECDSA(skBytes)
		if err != nil {
			fatal(err)
		}
		sender := crypto.PubkeyToAddress(sk.PublicKey)
		lk := leanKey(*seed)
		pk := lk.PublicKey()
		data := append([]byte{txtypes.SetKeySelector}, txtypes.LeanSphincsVerifier.Bytes()...)
		data = append(data, pk[:]...)
		setKey := &txtypes.Frame{
			Mode:   txtypes.FrameModeSender,
			Flags:  txtypes.ApproveNone,
			Limits: txtypes.FrameLimits{Execution: *execGas, State: *stateGas},
			Value:  new(uint256.Int),
			Data:   data,
		}
		frames := []*txtypes.Frame{
			txtypes.Secp256k1ProofFrame(sender),
			txtypes.LeanSphincsProofFrame(pk),
			txtypes.SelfVerifyFrame(txtypes.FrameLimits{Execution: 50000}),
			setKey,
		}
		tx := txtypes.NewFrameTx(uint256.MustFromBig(mustBig(*chainID)), sender, *nonce, fees(*feeCap, *tip), frames)
		if err := tx.SignProof(0, sk); err != nil {
			fatal(err)
		}
		if err := tx.SignProofLeanSphincs(1, lk); err != nil {
			fatal(err)
		}
		emit(tx, "0x"+hex.EncodeToString(pk[:]))
	case "spend", "ecdsa":
		fs := flag.NewFlagSet(os.Args[1], flag.ExitOnError)
		seed := fs.String("lean-seed", "", "lean seed file")
		stealth := fs.String("stealth-key", "", "stealth secp256k1 key file")
		senderS := fs.String("sender", "", "sender address")
		toS := fs.String("to", "", "recipient")
		valueS := fs.String("value", "0", "value wei")
		nonce := fs.Uint64("nonce", 0, "sender nonce")
		chainID := fs.String("chain-id", "702633016", "chain id")
		feeCap := fs.String("fee-cap", "1000000000", "max fee per gas wei")
		tip := fs.String("tip", "1000000", "tip wei")
		stateGas := fs.Uint64("state-gas", 0, "state gas on the transfer frame")
		_ = fs.Parse(os.Args[2:])
		sender := common.HexToAddress(*senderS)
		to := common.HexToAddress(*toS)
		value := uint256.MustFromBig(mustBig(*valueS))
		transfer := txtypes.UserOpFrame(&to, value, nil, txtypes.FrameLimits{Execution: 60000, State: *stateGas})
		verify := txtypes.SelfVerifyFrame(txtypes.FrameLimits{Execution: 50000})
		if os.Args[1] == "spend" {
			lk := leanKey(*seed)
			pk := lk.PublicKey()
			frames := []*txtypes.Frame{txtypes.LeanSphincsProofFrame(pk), verify, transfer}
			tx := txtypes.NewFrameTx(uint256.MustFromBig(mustBig(*chainID)), sender, *nonce, fees(*feeCap, *tip), frames)
			if err := tx.SignProofLeanSphincs(0, lk); err != nil {
				fatal(err)
			}
			emit(tx, "0x"+hex.EncodeToString(pk[:]))
			return
		}
		skBytes := readHexFile(*stealth)
		var sk *ecdsa.PrivateKey
		sk, err := crypto.ToECDSA(skBytes)
		if err != nil {
			fatal(err)
		}
		if crypto.PubkeyToAddress(sk.PublicKey) != sender {
			fatal(fmt.Errorf("stealth key does not match sender"))
		}
		frames := []*txtypes.Frame{txtypes.Secp256k1ProofFrame(sender), verify, transfer}
		tx := txtypes.NewFrameTx(uint256.MustFromBig(mustBig(*chainID)), sender, *nonce, fees(*feeCap, *tip), frames)
		if err := tx.SignProof(0, sk); err != nil {
			fatal(err)
		}
		emit(tx, "")
	default:
		fatal(fmt.Errorf("unknown command %s", os.Args[1]))
	}
}
