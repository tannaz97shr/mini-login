// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Login",
  description: "Client-side auth demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-white text-black dark:bg-neutral-900 dark:text-neutral-100 antialiased">
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <div className="container-size flex items-center justify-between py-3">
            <span className="font-medium">Simple Login</span>
          </div>
        </header>
        <main className="container-size py-8">{children}</main>
      </body>
    </html>
  );
}
