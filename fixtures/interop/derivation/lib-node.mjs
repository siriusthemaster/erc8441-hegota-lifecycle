// Node binding of the primitives: loads the same vendored noble modules the browser page loads,
// so the Node run and the browser run execute identical crypto code.
import { hmac } from "./vendor/noble-hashes/hmac.js";
import { sha256, sha512 } from "./vendor/noble-hashes/sha2.js";
import { expand } from "./vendor/noble-hashes/hkdf.js";
import { keccak_256, sha3_256 } from "./vendor/noble-hashes/sha3.js";
import { secp256k1 } from "./vendor/noble-curves/secp256k1.js";
import { ml_kem1024, ml_kem768 } from "./vendor/noble-post-quantum/ml-kem.js";

export const lib = { hmac, sha256, sha512, expand, keccak_256, sha3_256, secp256k1, ml_kem1024 };
export { ml_kem768 };
