# iSkilled - Marketplace Platform

**iSkilled** is a modern marketplace web application built with the **TanStack ecosystem** (React Start, Router, Query) and powered by **Vite**, **Tailwind CSS v4**, and **Clerk** for authentication. It provides a seamless experience for buyers and sellers to connect, list services, and manage transactions.

![Hero Screenshot](public/1.png)

---

## ✨ Features

- 🔐 **Authentication** – Secure sign-in/sign-up with [Clerk](https://clerk.com/)
- 🧭 **File-based Routing** – Powered by TanStack Router with type safety
- 📡 **Data Fetching** – Efficient caching & synchronization via TanStack Query
- 🎨 **Styling** – Utility-first CSS with Tailwind CSS v4 + `tw-animate-css`
- 📊 **Analytics** – Integrated with PostHog for product insights
- 🚀 **Deployment** – Built on Nitro (nightly) for server-side capabilities

---

![Home](public/2.png)

---

## 🧰 Tech Stack

| Category         | Technologies                                                                 |
|------------------|------------------------------------------------------------------------------|
| Framework        | TanStack React Start (latest), React 19                                      |
| Routing & State  | TanStack Router, TanStack Query, `react-router-ssr-query`                    |
| Auth             | Clerk (`@clerk/clerk-react`, `@clerk/tanstack-react-start`)                  |
| Styling          | Tailwind CSS v4, `tailwind-merge`, `clsx`, `class-variance-authority`        |
| Build Tool       | Vite, Rolldown Babel plugin                                                  |
| DevTools         | TanStack Router DevTools, Query DevTools, React DevTools                     |
| Compiler         | React Compiler (Babel plugin)                                                |
| Analytics        | PostHog JS                                                                   |
| Icons            | Lucide React                                                                 |
| Linting          | Biome                                                                        |

---

![Home](public/3.png)

---

![Home](public/4.png)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm

---

![Home](public/5.png)

---

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/iSkilled.git
cd iSkilled

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your Clerk keys, PostHog key, etc.