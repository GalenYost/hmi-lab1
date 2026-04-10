import { fail, redirect } from "@sveltejs/kit";
import { login_user, create_user, logout_user } from "$lib/server/user-service";
import { UserRole } from "$prisma/enums";
import { prisma } from "$lib/db";
import { Prisma } from "$prisma/client";

import { PRISMA_FAIL_CODE } from "$lib/types.d";

export const actions = {
    login: async ({ request, cookies }) => {
        const data = await request.formData();
        const username = data.get("username")?.toString();
        const password = data.get("password")?.toString();
        if (!username || !password) return fail(400, {
            message: "Username or password missing"
        });

        const agent = request.headers.get("user-agent");
        const session = await login_user(username, password, agent);
        if (session instanceof Response) {
            const errorData = await session.json();
            return fail(session.status, { message: errorData.message });
        }

        cookies.set("session_token", session.token, {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            secure: Deno.env.get("ENV") === "PROD",
            maxAge: 60*60*24*7,
        });

        return { message: "Success" };
    },

    register: async ({ request, cookies }) => {
        const data = await request.formData();
        const username = data.get("username")?.toString();
        const password = data.get("password")?.toString();
        if (!username || !password) return fail(400, {
            message: "Username or password missing"
        });

        try {
            await create_user(username, password, null, UserRole.USER);
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError) {
                if (e.code === PRISMA_FAIL_CODE.UNIQUE_CONSTAINT_FAIL_CODE) {
                    return fail(500, {
                        message: "User already exists",
                    });
                }
            }
            console.error(e);
        }

        return { message: "Success" };
    },

    logout: async ({ request, cookies }) => {
        const token = cookies.get("session_token");
        if (!token) return fail(403, { message: "Unauthorized" });

        const result = await logout_user(token);

        if (result) {
            cookies.delete("session_token", { path: "/" });
            return { message: "Success" };
        } else return fail(500, { message: "Something went wrong"});
    },
};

export const load = async () => {
    const newReleases = await prisma.book.findMany({
        where: {
            preorder_available_since: null,
            release_date: {
                gte: new Date(Date.now() - 21*24*60*60*1000)
            }
        },
        orderBy: { release_date: "desc" },
        take: 10,
    });

    const preOrders = await prisma.book.findMany({
        where: {
            preorder_available_since: { not: null },
        },
        orderBy: { release_date: "desc" },
        take: 10,
    });

    const excludedIds = [
        ...newReleases.map(book => book.id),
        ...preOrders.map(book => book.id)
    ];

    const normalBooks = await prisma.book.findMany({
        where: {
            id: { notIn: excludedIds }
        },
        orderBy: { release_date: "desc" }
    });

    return {
        newReleases,
        preOrders,
        normalBooks
    };
}
