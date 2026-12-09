# Kova Store

A clean, modern e-commerce storefront built with **Next.js App Router**, **React**, **Tailwind CSS**, **Express**, **MongoDB (Mongoose)**, and **NextAuth**.

## Features

- **Storefront & Catalog**: Browse featured items, filter by category, search products, and sort by price or rating.
- **Product Details**: View product specifications, select variants, and add items directly to the cart.
- **Shopping Cart & Checkout**: Persistent local cart with quantity controls and authenticated order placement.
- **Customer Dashboard**: Sign in or register to view personal order history.
- **Admin Console**: Manage products and review customer orders.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Styling**: Tailwind CSS v4
- **API & Data**: Express 5 product service + JSON catalog fallback, MongoDB & Mongoose for users/orders
- **Authentication**: NextAuth v5 (Credentials)
- **Validation**: Zod & React Hook Form

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the Next.js development server:
   ```bash
   npm run dev
   ```

3. Optionally run the standalone Express catalog server:
   ```bash
   npm run server
   ```
