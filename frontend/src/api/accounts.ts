// this files communicates with the backend api and handles http requests related to user accounts

<<<<<<< HEAD
=======
export type UserProfile = {
    user: number;
    first_name: string;
    last_name: string;
    email: string;
};

>>>>>>> 6a0bcde (authentication finished)
function getCSRFToken() {
    return document.cookie
        .split("; ")
        .find(row => row.startsWith("csrftoken="))
        ?.split("=")[1] ?? "";
}

export async function fetch_home() {
    const response = await fetch("/api/accounts/", {
        method: "GET",
    });

    console.log("Status:", response.status);
    console.log("Content-Type:", response.headers.get("content-type"));

    const body = await response.text();
    console.log("Response body:", body);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = JSON.parse(body);

    if (
        data === null ||
        typeof data !== "object" ||
        !("message" in data) ||
        typeof data.message !== "string"
    ) {
        throw new Error("Home response is incorrect.");
    }

    return { message: data.message };
}

<<<<<<< HEAD
=======
export async function fetch_profile(): Promise<UserProfile> {
    const response = await fetch("/api/accounts/profile/");

    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            throw new Error("Sign in to view your profile.");
        }
        throw new Error(`Unable to load your profile (HTTP ${response.status}).`);
    }

    const data: unknown = await response.json();
    if (
        data === null ||
        typeof data !== "object" ||
        !("user" in data) ||
        typeof data.user !== "number" ||
        !("first_name" in data) ||
        typeof data.first_name !== "string" ||
        !("last_name" in data) ||
        typeof data.last_name !== "string" ||
        !("email" in data) ||
        typeof data.email !== "string"
    ) {
        throw new Error("The profile response is invalid.");
    }

    return {
        user: data.user,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
    };
}

>>>>>>> 6a0bcde (authentication finished)
export async function register_user(
    first_name: string,
    last_name: string,
    username: string, 
    password: string,
    email: string) {

    await fetch("/api/accounts/csrf/");

    const response = await fetch("/api/accounts/register/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken(),
        },
        body: JSON.stringify({ 
            first_name,
            last_name,
            username, 
            password,
            email
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return data ;
<<<<<<< HEAD

=======
}

export async function login_user(username: string, password: string) {
    await fetch("/api/accounts/csrf/");

    const response = await fetch("/api/accounts/login/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken(),
        },
        body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return data;
}

export async function logout_user() {
    await fetch("/api/accounts/csrf/");
    
    const response = await fetch("/api/accounts/logout/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCSRFToken(),
        },
    });

    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return data;
>>>>>>> 6a0bcde (authentication finished)
}