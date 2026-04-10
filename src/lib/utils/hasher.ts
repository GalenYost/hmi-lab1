import { argon2id } from "hash-wasm";

const HASH_STRING_ITERATIONS = 2;
const HASH_MEMORY_SIZE = (1024*64);
const HASH_LENGTH = 32;
const HASH_OUTPUT_TYPE = "encoded";

export const hashPassword = async function(password: string) {
    const salt = crypto.getRandomValues(new Uint8Array(16));

    return await argon2id({
        password: password,
        salt: salt,
        parallelism: 1,
        iterations: HASH_STRING_ITERATIONS,
        memorySize: HASH_MEMORY_SIZE,
        hashLength: HASH_LENGTH,
        outputType: HASH_OUTPUT_TYPE,
    });
}
