export const API = import.meta.env.VITE_API_URL || "http://localhost:8081";

// Small fetch wrapper: adds the JWT, parses JSON/text, throws Error(message) on failure.
export async function api(path, options = {}) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    const text = await response.text();
    let data = text;
    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        // plain text response (e.g. the JWT from /auth/login)
    }

    if (!response.ok) {
        if (response.status === 401 && !path.startsWith("/auth")) {
            localStorage.removeItem("token");
            window.location.assign("/");
        }
        const message =
            (data && data.message) ||
            (typeof data === "string" && data) ||
            "Something went wrong";
        throw new Error(message);
    }

    return data;
}
