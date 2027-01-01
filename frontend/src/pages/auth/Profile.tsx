import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  fetch_profile,
  logout_user,
  type UserProfile,
} from "@/api/accounts";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let isActive = true;

    async function loadProfile() {
      try {
        const data = await fetch_profile();
        if (isActive) {
          setProfile(data);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load your profile.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadProfile();
    return () => {
      isActive = false;
    };
  }, []);

  async function handleSignOut() {
    setLogoutError("");
    setIsSigningOut(true);

    try {
      await logout_user();
      navigate("/", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Unable to sign out.",
      );
      setIsSigningOut(false);
    }
  }

  const fullName = profile
    ? `${profile.first_name} ${profile.last_name}`.trim() || "Your profile"
    : "";
  const initials = profile
    ? `${profile.first_name[0] ?? ""}${profile.last_name[0] ?? ""}`.toUpperCase() ||
      profile.email[0]?.toUpperCase() ||
      "U"
    : "U";

  return (
    <div className="min-h-svh bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              S
            </span>
            Second Brain
          </Link>
          <Badge variant="secondary">Personal space</Badge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Account
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Your profile
            </h1>
            <p className="mt-2 text-muted-foreground">
              View your account details and sign-in status.
            </p>
          </div>
          {profile && (
            <Button
              variant="outline"
              onClick={handleSignOut}
              disabled={isSigningOut}
            >
              {isSigningOut ? "Signing out..." : "Sign out"}
            </Button>
          )}
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="py-8 text-sm text-muted-foreground">
              Loading your profile...
            </CardContent>
          </Card>
        ) : profile ? (
          <div className="space-y-6">
            <Card>
              <CardContent className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:py-8">
                <Avatar className="size-16" size="lg">
                  <AvatarFallback className="bg-primary text-lg font-semibold text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-xl font-semibold tracking-tight">
                    {fullName}
                  </h2>
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {profile.email || "No email address on file"}
                  </p>
                </div>
                <Badge variant="outline">Signed in</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account details</CardTitle>
                <CardDescription>
                  Information associated with your account.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-5 sm:grid-cols-2">
                  <ProfileDetail
                    label="First name"
                    value={profile.first_name || "Not provided"}
                  />
                  <ProfileDetail
                    label="Last name"
                    value={profile.last_name || "Not provided"}
                  />
                  <ProfileDetail
                    label="Email"
                    value={profile.email || "Not provided"}
                  />
                  <ProfileDetail label="Account ID" value={String(profile.user)} />
                </div>
              </CardContent>
            </Card>

            {logoutError && (
              <p className="text-sm text-destructive" role="alert">
                {logoutError}
              </p>
            )}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Profile unavailable</CardTitle>
              <CardDescription>
                {error || "Sign in to view your profile."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Separator className="mb-5" />
              <Button asChild>
                <Link to="/login">Go to sign in</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}

function ProfileDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="break-words font-medium">{value}</p>
    </div>
  );
}
