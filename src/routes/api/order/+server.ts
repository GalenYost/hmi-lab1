import { Prisma } from "$prisma/client";
import { UserRole, User } from "$prisma/enums";

import { PRISMA_FAIL_CODE } from "$lib/types.d";
import { prisma } from "$lib/db";
import { apiGenerateQuickResponse } from "$lib/utils/api";

import { json } from "@sveltejs/kit";

export async function POST({ request, locals }) {
    const user = locals.user;
    if (!user)
        return apiGenerateQuickResponse(401, "Unauthorized");

    const { book_id } = await request.json();
    if (!book_id)
        return apiGenerateQuickResponse(400, "Book ID not found");

    try {
        const book = await prisma.book.findUnique({
            where: { id: book_id },
        });

        if (!book) return apiGenerateQuickResponse(404, "Book not found");
        if (book.amount_available < 1)
            return apiGenerateQuickResponse(400, "Out of stock");

        const order = await prisma.order.create({
            data: {
                user_id: user.id,
                book_id: book_id,
            }
        });

        await prisma.book.update({
            where: { id: book_id },
            data: {
                amount_available: book.amount_available - 1,
            },
        });

        return apiGenerateQuickResponse(201, "Success");
    } catch (error) {
        console.error(error);
        return apiGenerateQuickResponse(500, "Internal server error");
    }
}

export async function DELETE({ request, locals }) {
    if (!locals.user) return apiGenerateQuickResponse(401, "Not authorized");

    const { order_id } = await request.json();
    if (!order_id) return apiGenerateQuickResponse(400, "Order id not provided");

    const order = await prisma.order.findUnique({
        where: { id: order_id },
    });
    if (!order) return apiGenerateQuickResponse(404, "Order not found");
    if (order.user_id !== locals.user.id) return apiGenerateQuickResponse(403, "Forbidden");

    await prisma.order.delete({
        where: { id: order_id },
    });

    const new_list = await prisma.order.findMany({
        where: { user_id: locals.user.id },
        include: {
            book: true
        }
    });

    return json({
        status: 200,
        list: new_list,
    });
}
