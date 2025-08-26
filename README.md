# Simple Login – Next.js + TypeScript + Tailwind v4.1 + shadcn-style UI

A minimal App Router project showing **client-side auth** with **Zod** (Iranian mobile formats), **localStorage session**, **theme switching** via `next-themes`, and a two-page flow: **Login → Dashboard** (dashboard is `/`).

---

## Features (interview checklist)

- ✅ Next.js **App Router** + **TypeScript**
- ✅ Tailwind **v4.1** (via `@tailwindcss/postcss`)
- ✅ Minimal shadcn-style UI: Button, Input, Label, Spinner
- ✅ **Zod** client-side validation for Iranian mobile:
  - `09*********`, `00989*********`, `+989*********`
- ✅ Fetch demo user from `https://randomuser.me/api/?results=1&nat=us`
- ✅ Store “session” in **localStorage**
- ✅ Dashboard `/` shows welcome, **logout** clears storage and redirects to `/login`
- ✅ **Responsive**, **accessible**, concise comments
- ✅ **Theme switcher** (light/dark/system) with `next-themes`
- ✅ Layout + metadata

---

## Quick start

> Prereqs: Node 18+ / 20+

```bash
# 1) Install deps
npm install

# If you created a bare C-N-A project, add required packages:
npm i tailwindcss @tailwindcss/postcss zod clsx class-variance-authority lucide-react

# 2) (If missing) Dev types
npm i -D @types/react @types/react-dom @types/node

# 3) Run
npm run dev
# open http://localhost:3000
```
