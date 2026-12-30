export async function register(username: string, password: string) {
    const response = await fetch("/api/accounts/register/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username,
            password,
        }),
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return await response.json();
}