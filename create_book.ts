import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { BookCategory } from "./generated/prisma/enums.ts";

const adapter = new PrismaPg({ connectionString: Deno.env.get("DATABASE_URL") });
const prisma = new PrismaClient({ adapter });

const name = prompt("name:");
if (!name) {
    console.error("name is required");
    Deno.exit(1);
}

const description = prompt("desc:");

const author = prompt("author:");
if (!author) {
    console.error("author is required");
    Deno.exit(1);
}

const validCategories = Object.values(BookCategory);
const categoryInput = prompt(`category (${validCategories.join(" | ")}):`);
if (!categoryInput || !validCategories.includes(categoryInput as BookCategory)) {
    console.error(`invalid category. must be one of: ${validCategories.join(", ")}`);
    Deno.exit(1);
}

const priceStr = prompt("price:");
const price = priceStr ? parseFloat(priceStr) : 0;

const pre_order_input = prompt("preorder date:");
let preorder_available_since
if (pre_order_input) {
    preorder_available_since = new Date(pre_order);
}

const release_date_inp = prompt("release date:");
let release_date
if (release_date_inp) {
    release_date = new Date(release_date_inp);
}

const preview_link = prompt("preview link:");

try {
    const book = await prisma.book.create({
        data: {
            name,
            author,
            description,
            cost: price,
            category: categoryInput as BookCategory,
            preorder_available_since,
            preview_link,
        }
    });
    console.log(book);
} catch (error) {
    console.error(error);
} finally {
    await prisma.$disconnect();
}
