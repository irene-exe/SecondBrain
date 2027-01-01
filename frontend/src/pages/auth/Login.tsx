import { useState, type SubmitEvent } from "react";
<<<<<<< HEAD
import { Link } from "react-router-dom";
=======
import { Link, useNavigate } from "react-router-dom";
>>>>>>> 6a0bcde (authentication finished)

import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<<<<<<< HEAD
export default function Login() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Authentication is not connected yet. Please try again later.");
  }
=======
import { login_user } from "@/api/accounts";

export default function Login() {
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const username = String(formData.get("username") ?? "");
      const password = String(formData.get("password") ?? "");

      setStatus("");
      try {
        await login_user(username, password);
        navigate("/profile", { 
          replace: true,
          state: {
            message: "Login successful."
          }
        });
      } catch (error) {
        setStatus(
          error instanceof Error ? error.message : "Login failed.",
        );
      }
    }
>>>>>>> 6a0bcde (authentication finished)

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to pick up where you left off."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            autoComplete="username"
            placeholder="Your username"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            required
          />
        </div>

        <Button className="h-10 w-full" type="submit">
          Sign in
        </Button>

        {status && (
          <p className="text-sm text-muted-foreground" role="status">
            {status}
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link
          className="font-medium text-foreground underline-offset-4 hover:underline"
          to="/register"
        >
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
}
