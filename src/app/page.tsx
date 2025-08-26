"use client";

import { Button } from "@/components/ui/button";
import { clearSession, getSession } from "@/lib/session";
import { useRouter } from "next/navigation";
import * as React from "react";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = React.useState<string | null>(null);

  React.useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
      return;
    }
    setName(session.name || "User");
  }, [router]);

  function handleLogout() {
    clearSession();
    router.replace("/login");
  }

  return (
    <section className="mx-auto w-full max-w-2xl">
      <div
        className="
          rounded-xl border p-6 shadow-sm
          border-neutral-200 bg-white
          dark:border-neutral-800 dark:bg-neutral-900
        "
      >
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Welcome{name ? `, ${name}` : ""}!
          </h1>
          <Button onClick={handleLogout}>Log out</Button>
        </header>

        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
          You are now logged in via a client-only session stored in{" "}
          <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-800">
            localStorage
          </code>
          .
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div
            className="
              rounded-lg border p-4
              border-neutral-200 bg-neutral-50
              dark:border-neutral-800 dark:bg-neutral-950/50
            "
          >
            <h2 className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
              Session
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              This demo keeps session client-side only and redirects to{" "}
              <span className="font-medium">/login</span> if missing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
