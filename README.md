# Feane: food ordering

A restaurant website built with Next.js. Visitors browse the menu, add dishes to a cart, order for cash on delivery and book a table. Signed-in users manage their profile and follow their orders. An admin panel manages products, categories, orders, reservations and the footer.

## Features

- **Menu** with category filter, product pages with sizes and extras, and search
- **Cart** kept in the browser, so it survives a refresh
- **Orders**: the server calculates every price from the database; customers follow the status (Payment → Preparing → On the way → Delivered)
- **Table booking** form
- **Accounts**: email and password, or GitHub (Google is optional)
- **Profile**: account details, password change, order history
- **Admin panel** at `/admin`: products, categories, orders, reservations, footer

## Technologies

| Area | Used |
|---|---|
| Framework | Next.js 14 (App Router for pages, `pages/api` for the API), React 18 |
| Language | TypeScript 5 in strict mode |
| Database | MongoDB with Mongoose |
| Login | NextAuth.js 4 (credentials, GitHub, optional Google) |
| State | Redux Toolkit (cart) |
| Forms | Formik and Yup |
| Styles | Tailwind CSS, Sass modules |
| Other | axios, react-slick, react-toastify, react-icons, bcryptjs |

## Folder structure

```
app/                  Pages (App Router)
  layout.tsx          HTML, fonts, global CSS, header and footer
  providers.tsx       Session, Redux store, toasts (client)
  page.tsx            Home page
  menu/  product/[id]/  cart/  order/[id]/  reservation/  about/
  auth/login/login/  auth/register/register/
  profile/[id]/  admin/  admin/profile/
  not-found.tsx  error.tsx  */loading.tsx
pages/api/            API routes (backend)
components/           React components; interactive ones start with "use client"
layout/               Page frame: header, content, footer
models/               Mongoose models
schema/               Yup validation, shared by forms and API
types/                Types of the data the browser receives, NextAuth additions
redux/                Cart slice, typed hooks and localStorage sync
util/                 Database connection, auth helpers, constants
scripts/seed.ts       Sample products
public/images/        Pictures
```

Pages in `app/` are server components: they read the database directly. The interactive parts (forms, cart, tabs) are client components that receive the data as props.

## Setup

Requirements: Node.js 20.6 or newer, and a MongoDB database (for example a free MongoDB Atlas cluster).

1. Install the packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in the values:

   | Variable | What it is |
   |---|---|
   | `MONGODB_URI` | MongoDB connection string |
   | `NEXTAUTH_URL` | Address of the site, `http://localhost:3000` locally |
   | `NEXTAUTH_SECRET` | Long random string |
   | `GITHUB_ID`, `GITHUB_SECRET` | GitHub OAuth app; callback URL: `<NEXTAUTH_URL>/api/auth/callback/github` |
   | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional; Google login appears only when both are set |
   | `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Admin panel login |
   | `ADMIN_TOKEN` | Long random string, stored in the admin cookie |

   A random string can be made with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Never commit `.env`: it is listed in `.gitignore`.
3. Start the development server and open http://localhost:3000:
   ```bash
   npm run dev
   ```

## Sample data

Create the categories in the admin panel first, then run:

```bash
npm run seed
```

It adds one sample product to each category named Pizza, Hamburger, Drink or Shaurma that has no products yet; other categories are skipped. Running it again does not create duplicates.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Runs the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check; after a fresh clone run `npm run build` once before it |
| `npm run seed` | Sample products (see above) |
