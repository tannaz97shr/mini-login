"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSession, setSession } from "@/lib/session";
import { iranMobileSchema } from "@/lib/validator";
import type { Session } from "@/types/user";
import { useRouter } from "next/navigation";
import * as React from "react";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // If already logged in, go home (/)
  React.useEffect(() => {
    const s = getSession();
    if (s) router.replace("/");
  }, [router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const parsed = iranMobileSchema.safeParse(phone);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid phone number");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!res.ok) throw new Error("Failed to fetch user");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = (await res.json()) as any;
      const user = data.results?.[0];

      const session: Session = {
        name: `${user?.name?.first ?? "Guest"} ${
          user?.name?.last ?? ""
        }`.trim(),
        phone: parsed.data,
        email: user?.email ?? undefined,
        avatar: user?.picture?.thumbnail ?? undefined,
        createdAt: new Date().toISOString(),
      };

      setSession(session);
      router.replace("/");
    } catch (err) {
      console.error(err);
      setError("Could not log in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-[calc(100dvh-140px)] w-full max-w-md items-center">
      <div
        className="
          w-full rounded-xl border p-6 shadow-sm
          border-neutral-200 bg-white
          dark:border-neutral-800 dark:bg-neutral-900
        "
        role="region"
        aria-labelledby="login-title"
      >
        <div className="mb-6">
          <h1
            id="login-title"
            className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
          >
            Login
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            Enter your Iranian mobile number to continue.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="phone">Mobile number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              placeholder="09********* or 00989********* or +989*********"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "phone-error" : undefined}
              error={error ?? undefined}
            />
            {error ? (
              <p id="phone-error" className="sr-only">
                {error}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            isLoading={loading}
            disabled={loading}
            aria-busy={loading}
            className="w-full"
          >
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <div className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
          Accepted formats: <code>09*********</code>,{" "}
          <code>00989*********</code>, <code>+989*********</code>
        </div>
      </div>
    </section>
  );
}
