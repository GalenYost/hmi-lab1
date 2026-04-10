import type { PageServerLoad } from "./$types";
import { redirect } from "@sveltejs/kit";
import { prisma } from "$lib/db";

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.user) return redirect(303, "/");

    const orders = await prisma.order.findMany({
        where: { user_id: locals.user.id },
        include: { book: true },
    });

    return {
        orders,
    };
};
