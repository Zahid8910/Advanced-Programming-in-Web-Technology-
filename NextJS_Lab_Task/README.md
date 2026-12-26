# Next.js Lab Task

This folder contains the complete Product Inventory practical lab application.

## Projects

- `product-dashboard`: Next.js frontend
- `product-inventory-api`: NestJS and PostgreSQL backend

## Frontend

```bash
cd product-dashboard
pnpm install
pnpm dev
```

The frontend runs at `http://localhost:3000`.

## Backend

```bash
cd product-inventory-api
npm install
cp .env.example .env
npm run start:dev
```

Set `DB_PASSWORD` in `.env` and keep credentials out of source control.

The backend runs at `http://localhost:4000`.

## Features

- Product CRUD operations
- Search and category filtering
- Price and stock updates
- Active status toggling
- Responsive Tailwind CSS interface
- Light and dark themes
- CSR, SSR and SSG demonstrations
