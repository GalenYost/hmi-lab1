export const apiGenerateQuickResponse = function(code: number, message: string) {
    return new Response(JSON.stringify({
        message: message,
    }), { status: code });
}

export const apiFetch = async function(endpoint: string, options: RequestInit = {}) {
    const headers = new Headers(options.headers);
    if (!headers.has("Content-Type") &&
        options.body &&
        typeof options.body === "string"
    ) {
        headers.set("Content-Type", "application/json");
    }

    return fetch(endpoint, {
        ...options,
        headers
    });
}
