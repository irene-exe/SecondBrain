
import { useEffect, useState } from "react";
import { fetch_home } from "@/api/accounts";

export default function Home () {
    const [text, setText] = useState("Loading...");

    async function loadHomeText() {
        try {
            const data = await fetch_home();
            setText(data.message);
        } catch (error) {
            setText(`Error: ${(error as Error).message}`);
        }
    }

    useEffect (() => {
        loadHomeText();
    }, []);
    

    return (
        <p role="status">{text}</p>
    )
}
