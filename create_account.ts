import { argon2id } from "hash-wasm";
import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: Deno.env.get("DATABASE_URL") });
const prisma = new Prisma.PrismaClient({ adapter });

const ADMIN_USERNAME = Deno.env.get("ADMIN_USERNAME");
const ADMIN_PASSWORD = Deno.env.get("ADMIN_PASSWORD");
const HASH_STRING_ITERATIONS = 2;
const HASH_MEMORY_SIZE = (1024*64);
const HASH_LENGTH = 32;
const HASH_OUTPUT_TYPE = "encoded";

async function main() {
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
        console.error("missing ADMIN_USERNAME or ADMIN_PASSWORD");
        Deno.exit(1);
    }

    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hashedPassword = await argon2id({
        password: ADMIN_PASSWORD,
        salt: salt,
        parallelism: 1,
        iterations: HASH_STRING_ITERATIONS,
        memorySize: HASH_MEMORY_SIZE,
        hashLength: HASH_LENGTH,
        outputType: HASH_OUTPUT_TYPE,
    });

    await prisma.user.upsert({
        where: { username: ADMIN_USERNAME },
        update: {},
        create: {
            username: ADMIN_USERNAME,
            password: hashedPassword,
            role: "ADMIN",
            experience: 0,
        },
    });
}

main()
    .catch((e) => {
        console.error(e);
        Deno.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
