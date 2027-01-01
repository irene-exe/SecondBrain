import { type ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";

type AuthLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex xl:p-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.14),transparent_55%)]"
        />
        <div className="relative flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 text-lg font-semibold">
            S
          </span>
          <span className="font-semibold tracking-tight">Second Brain</span>
        </div>

        <div className="relative max-w-lg">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
            Your ideas, in one place
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            A little more space to think.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-primary-foreground/70">
            Capture your thoughts, organize what matters, and find your way
            back to the ideas you want to keep.
          </p>

          <div className="mt-10 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
            <p className="text-sm font-medium">A note to come back to</p>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/70">
              Small thoughts can turn into your next big idea.
            </p>
          </div>
        </div>

        <p className="relative text-sm text-primary-foreground/50">
          Your personal space for thinking clearly.
        </p>
      </aside>

      <section className="flex min-h-svh items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-8 flex items-center gap-3 font-semibold tracking-tight lg:hidden"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              S
            </span>
            Second Brain
          </Link>

          <Card className="border-0 shadow-none sm:border sm:shadow-sm">
            <CardHeader className="gap-2 px-6 pt-6 sm:px-8 sm:pt-8">
              <CardTitle className="text-2xl tracking-tight">
                {title}
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
              {children}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
