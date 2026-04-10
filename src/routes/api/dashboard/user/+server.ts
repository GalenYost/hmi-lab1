import { Prisma } from "$prisma/client";
import { UserRole, User } from "$prisma/enums";

import { PRISMA_FAIL_CODE } from "$lib/types.d";
import { prisma } from "$lib/db";
import { hashPassword } from "$lib/utils/hasher";
import { apiGenerateQuickResponse } from "$lib/utils/api";

import {
    validateUsername,
    validatePassword,
    validateEmail,

    MIN_USERNAME_LENGTH, MAX_USERNAME_LENGTH,
    MIN_PASSWORD_LENGTH,
} from "$lib/utils/validator";

import {
    create_user,
    delete_user
} from "$lib/server/user-service";

export async function GET({ request }) {
    try {
        const { id } = await request.json();
        if (!id) return apiGenerateQuickResponse(400, "ID not provided");

        const user = await prisma.user.findUnique({
            where: { id: id },
            omit: {
                password: true,
            },
        });

        return new Response(JSON.stringify({
            message: "Success",
            data: user,
        }), { status: 201 });
    } catch (error) {
        console.error(error);
        return apiGenerateQuickResponse(500, "Internal server error");
    }
}

export async function POST({ request }) {
    try {
        const { username, password, email, role } = await request.json();

        if (!username || username.length < 1)
            return apiGenerateQuickResponse(400, "Username not provided");
        if (!password || password.length < 1)
            return apiGenerateQuickResponse(400, "Password not provided");
        if (!role || role.length < 1)
            return apiGenerateQuickResponse(400, "Role not provided");

        if (!validateUsername(username))
            return apiGenerateQuickResponse(400, "Username must be " + MIN_USERNAME_LENGTH + " to " + MAX_USERNAME_LENGTH + " characters long");
        if (!validatePassword(password))
            return apiGenerateQuickResponse(400, "Password must be atleast " + MIN_PASSWORD_LENGTH + " characters long");
        if (email.length !== 0 && !validateEmail(email))
            return apiGenerateQuickResponse(400, "Incorrect email format");

        const user = await create_user(username, password, email, role);

        console.log("User created");
        console.log("ID: " + user.id);
        return apiGenerateQuickResponse(201, "Success");
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ message: "Internal server error" }), { status: 500 });
    }
}

export async function DELETE({ request }) {
    try {
        const { id } = await request.json();
        if (!id) return apiGenerateQuickResponse(400, "ID not provided");

        const user = await delete_user(id);

        console.log("Deleted user");
        console.log("ID: " + user.id);
        return apiGenerateQuickResponse(204, "Success");
    } catch (error) {
        console.error(error);
        return apiGenerateQuickResponse(500, "Internal server error");
    }
}
