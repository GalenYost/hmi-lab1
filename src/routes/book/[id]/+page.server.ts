import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

import { prisma } from "$lib/db";

export const load: PageLoad = async ({ params }) => {
    const id = Number(params.id);
    if (!id) error(500, "Invalid id format");

    const book = await prisma.book.findUnique({
        where: { id: id },
    });

    if (!book) error(404, "Not found");
    else return { book };
}
