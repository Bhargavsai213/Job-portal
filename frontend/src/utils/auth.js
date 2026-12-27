function getPayload() {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
        const parts = token.split(".");
        if (parts.length !== 3) return null;

        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(base64));
    } catch {
        return null;
    }
}

export function isTokenValid() {
    const payload = getPayload();
    // JWT expiration is measured in seconds.
    return !!payload && !!payload.exp && payload.exp * 1000 > Date.now();
}

export function getRole() {
    return getPayload()?.role || null;
}

export function getEmail() {
    return getPayload()?.sub || null;
}

export function logout() {
    localStorage.removeItem("token");
}
