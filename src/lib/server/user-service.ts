import { UserRole } from "$prisma/enums";
import { prisma } from "$lib/db";
import { hashPassword } from "$lib/utils/hasher";
import { verifyPassword } from "$lib/utils/validator";
import { apiGenerateQuickResponse } from "$lib/utils/api";

export const get_user_by_token = async function(token: string) {
    const session = await prisma.userSession.findUnique({
        where: { token: token },
        include: { user: true },
    });
    return session.user;
}

export const get_user_by_username = async function(username: string) {
    const user = await prisma.user.findUnique({
        where: { username: username }
    });
    return user;
}

export const create_user = async function(username: string, password: string, email: string | null, role: UserRole) {
    const hashed_password = await hashPassword(password);
    const user = await prisma.user.create({
        data: {
            username: username,
            password: hashed_password,
            email: email ? email : null,
            role: role,
        }
    });
    return user;
}

export const delete_user = async function(id: number) {
    const user = await prisma.user.delete({
        where: { id: id },
    });
    return user;
}

export const login_user = async function(username: string, password: string, agent: string | null) {
    const user = await get_user_by_username(username);
    if (!user) return apiGenerateQuickResponse(401, "Invalid username");

    const match_password = await verifyPassword(password, user.password);
    if (!match_password) return apiGenerateQuickResponse(401, "Incorrect password");

    const expires_at = new Date();
    expires_at.setDate(expires_at.getDate() + 7);

    const session = await prisma.userSession.create({
        data: {
            user_id: user.id,
            expires_at: expires_at,
            user_agent: agent,
        }
    });

    return session;
}

export const logout_user = async function(token: string) {
    const session = await prisma.userSession.delete({
        where: {
            token: token,
        }
    });

    if (!session) return false;
    return true;
}
