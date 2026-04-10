import { argon2Verify } from "hash-wasm";

export const MIN_USERNAME_LENGTH = 8;
export const MAX_USERNAME_LENGTH = 30;

export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_VALIDATE_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUsername = function(username: string) {
    return username.length >= MIN_USERNAME_LENGTH
        && username.length <= MAX_USERNAME_LENGTH;
}

export const validatePassword = function(password: string) {
    return password.length >= MIN_PASSWORD_LENGTH;
}

export const validateEmail = function(email: string) {
    return EMAIL_VALIDATE_REGEX.test(email);
}

export const verifyPassword = async function(password: string, hash: string) {
    return await argon2Verify({
        password: password,
        hash: hash,
    });
}
