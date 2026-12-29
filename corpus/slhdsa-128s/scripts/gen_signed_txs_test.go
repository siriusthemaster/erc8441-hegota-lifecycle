package framepool

// pq-measure public run: signed frame txs for ALL 38 cases at several prefix budgets, for the live
// hegota-devnet-0 (chain id 705632405 only). Key from PQM_KEYFILE (hex, never printed). Sends nothing.
import (
	"bufio"
	"encoding/json"
	"fmt"
	"math/big"
	"os"
	"strings"
	"testing"

	"github.com/ethereum/go-ethereum/common"
	"github.com/ethereum/go-ethereum/common/hexutil"
	"github.com/ethereum/go-ethereum/core/types"
	"github.com/ethereum/go-ethereum/crypto"
	"github.com/holiman/uint256"
)

func TestPQMeasurePublicAll(t *testing.T) {
	keyFile := os.Getenv("PQM_KEYFILE")
	if keyFile == "" {
		t.Skip("PQM_KEYFILE not set")
	}
	chainID := big.NewInt(705632405)
	raw, err := os.ReadFile(keyFile)
	if err != nil {
		t.Fatal(err)
	}
	key, err := crypto.HexToECDSA(strings.TrimPrefix(strings.TrimSpace(string(raw)), "0x"))
	if err != nil {
		t.Fatal("bad key")
	}
	sender := crypto.PubkeyToAddress(key.PublicKey)
	if want := os.Getenv("PQM_EXPECT_ADDR"); !strings.EqualFold(want, sender.Hex()) {
		t.Fatalf("key address %s != expected %s", sender.Hex(), want)
	}
	verifier := common.HexToAddress(os.Getenv("PQM_VERIFIER"))
	var nonce uint64
	fmt.Sscan(os.Getenv("PQM_NONCE"), &nonce)
	f, _ := os.Open(os.Getenv("PQM_CASES"))
	defer f.Close()
	sc := bufio.NewScanner(f)
	sc.Buffer(make([]byte, 1<<20), 1<<20)
	out, _ := os.Create(os.Getenv("PQM_OUT"))
	defer out.Close()
	tip, feeCap := big.NewInt(1_000_000_000), big.NewInt(20_000_000_000)
	signer := types.NewBogotaSigner(chainID)
	sink := common.HexToAddress("0x000000000000000000000000000000000000dEaD")
	fixed := secp256k1ProofGas + verifyFrame(0).GasLimits.Execution
	for sc.Scan() {
		p := strings.Fields(sc.Text())
		if len(p) != 3 {
			continue
		}
		input := hexutil.MustDecode(p[2])
		for _, prefix := range []uint64{100_000, 300_000, 1_000_000 + fixed, 2_000_000} {
			limit := prefix - fixed
			slh := types.Frame{Mode: types.ModeProof, Target: &verifier, GasLimits: types.Limits{Execution: limit}, Value: new(uint256.Int), Data: input}
			verify := verifyFrame(types.ApproveExecutionAndPayment)
			verify.Target = &sender
			frames := []types.Frame{secp256k1ProofFrame(sender), slh, verify,
				{Mode: types.ModeSender, Target: &sink, GasLimits: types.Limits{Execution: 30_000}, Value: new(uint256.Int)}}
			inner := &types.FrameTx{ChainID: uint256.MustFromBig(chainID), Sender: sender, Nonce: nonce, Frames: frames,
				Fees: types.Fees{MaxPriorityFeePerGas: uint256.MustFromBig(tip)}}
			maxGas, err := types.FrameTxMaxGas(inner.Frames, inner.Sender)
			if err != nil {
				t.Fatal(err)
			}
			inner.Fees.MaxFee = new(uint256.Int).Mul(uint256.MustFromBig(feeCap), uint256.NewInt(maxGas))
			signProofFrame(t, &inner.Frames[0], signer.Hash(types.NewTx(inner)), key)
			tx := types.NewTx(inner)
			b, _ := tx.MarshalBinary()
			line, _ := json.Marshal(map[string]any{"case": p[0], "expect_valid": p[1] == "1", "prefix": prefix, "limit": limit, "nonce": nonce, "maxGas": maxGas, "hash": tx.Hash().Hex(), "raw": hexutil.Encode(b)})
			fmt.Fprintln(out, string(line))
		}
	}
	fmt.Println("PQM public txs written for", sender.Hex())
}
