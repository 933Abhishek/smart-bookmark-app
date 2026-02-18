<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# smart-bookmark-app

>>>>>>> 6508aea4848a83181dc289e6e01fc0e629c6d9f8
>>>>>>>
>>>>>>> 
# 🚀 Smart Bookmark App

A full-stack Smart Bookmark application built using **Next.js (App Router)** and **Supabase**.  
Users can log in with Google, add bookmarks, delete them, and see real-time updates.

---

## 🛠 Tech Stack

- ⚡ Next.js 14 (App Router)
- 🔐 Supabase (Auth + Database + Realtime)
- 🎨 Tailwind CSS
- 🌐 Vercel (Deployment)

---

## ✨ Features

- ✅ Google OAuth Login
- ✅ Protected Dashboard
- ✅ Add Bookmark (Title + URL)
- ✅ Delete Bookmark
- ✅ Realtime Updates
- ✅ User-specific Data (Each user sees only their bookmarks)
- ✅ Responsive UI with Tailwind CSS

---

## 📂 Project Structure
smart-bookmark-app/
│
├── app/
│ ├── page.tsx # Login Page
│ └── dashboard/
│ └── page.tsx # Dashboard Page
│
├── lib/
│ └── supabase.ts # Supabase Client
│
├── .env.local # Environment Variables (not pushed to GitHub)
├── package.json
└── README.md

---

## 🔐 Environment Variables

Create a `.env.local` file in the root folder:


### Columns:

| Column      | Type      |
|------------|----------|
| id         | uuid (Primary Key, default: gen_random_uuid()) |
| user_id    | text     |
| title      | text     |
| url        | text     |
| created_at | timestamp (default: now()) |

---

## ▶️ Run Locally

```bash
npm install
npm run dev

http://localhost:3000


