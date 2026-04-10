import { redirect, type Handle } from "@sveltejs/kit";
import { prisma } from "$lib/db";
import { apiGenerateQuickResponse } from "$lib/utils/api";
import { UserRole } from "$prisma/enums";
import type { User } from "@prisma/client";

const ADMIN_PAGES = [
    "/api/dashboard",
    "/api/user",
];

function handleProtection(user: User | null, allowedRoles: UserRole[]) {
    if (!user) return apiGenerateQuickResponse(401, "Unauthorized");
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role))
        return apiGenerateQuickResponse(403, "Forbidden");
}

export const handle: Handle = async ({ event, resolve }) => {
    event.locals.user = null;

    const token = event.cookies.get("session_token");

    if (token) {
        const session = await prisma.userSession.findUnique({
            where: { token: token },
            include: { user: true }
        });

        if (session) {
            if (session.expires_at < new Date()) {
                await prisma.userSession.delete({
                    where: { token: token }
                });
                event.cookies.delete("session_token", {
                    path: "/",
                });
            } else if (!session.revoked_at) event.locals.user = session.user;
        }
    }

    const path = event.url.pathname;

    if (path.startsWith("/api/dashboard")) {
        const response = handleProtection(event.locals.user, [UserRole.ADMIN, UserRole.LIBRARIAN]);
        if (response) return response;
    }

    if (path.startsWith("/account")) {
        if (!event.locals.user) return redirect(303, "/");
    }

    return resolve(event);
}
