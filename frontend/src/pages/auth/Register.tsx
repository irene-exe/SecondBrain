import { type SubmitEvent } from "react";
import { register } from "../../api/accounts"

export default function Register() {
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        await register(
            String(formData.get('username') ?? ''),
            String(formData.get('password') ?? ''),
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="username" />
            <input name="password" type="password" />
            <button type="submit">Register</button>
        </form>
    );
}