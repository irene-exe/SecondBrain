import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { register_user } from "@/api/accounts";

export default function Register() {
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const first_name = String(formData.get("first_name") ?? "");
    const last_name = String(formData.get("last_name") ?? "");
    const username = String(formData.get("username") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const passwordConfirmation = String(
      formData.get("password-confirmation") ?? "",
    );

    if (password !== passwordConfirmation) {
      setStatus("Passwords do not match.");
      return;
    }

    setStatus("");
    try {
      await register_user(first_name, last_name, username, password, email);
      navigate("/login", { 
        replace: true,
        state: {
          message: "Registration successful. Please log in."
        }
      });
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Registration failed.",
      );
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      description="Start building a place for all the ideas you want to keep."
    >
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            autoComplete="username"
            placeholder="Choose a username"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Name</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              id="first_name"
              name="first_name"
              placeholder="Jane"
              required
            />
            <Input
              id="last_name"
              name="last_name"
              placeholder="Doe"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            placeholder="123@gmail.com"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="Create a password"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password-confirmation">Confirm password</Label>
          <Input
            id="password-confirmation"
            name="password-confirmation"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="Enter your password again"
            required
          />
        </div>

        <Button className="h-10 w-full" type="submit">
          Create account
        </Button>

        {status && (
          <p className="text-sm text-muted-foreground" role="status">
            {status}
          </p>
        )}
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          className="font-medium text-foreground underline-offset-4 hover:underline"
          to="/login"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
