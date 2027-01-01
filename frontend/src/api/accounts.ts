// this files communicates with the backend api and handles http requests related to user accounts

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

}