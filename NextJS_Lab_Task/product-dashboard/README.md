# Inventory - Product Management

A responsive Product Inventory Application built as a Next.js undergraduate lab project.

## Technologies

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Axios
- NestJS
- PostgreSQL

## Project Structure

- `src/app`: Application routes and pages
- `src/custom_components`: Reusable React components
- `src/types`: Shared TypeScript types
- `src/lib`: Axios and error helpers

## Frontend

```bash
cd product-dashboard
pnpm install
pnpm run dev
```

The frontend runs at `http://localhost:3000`.

## Backend

Start the NestJS product API with PostgreSQL running:

```bash
cd product-inventory-api
npm install
npm run start:dev
```

The backend runs at `http://localhost:4000`.

Create a PostgreSQL database named `product_inventory_db`. Configure `DB_PASSWORD` in the backend `.env` file.

## API Endpoints

- `GET /products`
- `GET /products/:id`
- `GET /products/search?keyword=...`
- `GET /products/category/:cat`
- `POST /products`
- `PATCH /products/:id`
- `PATCH /products/:id/toggle`
- `PUT /products/:id`
- `DELETE /products/:id`

## Features

- Product dashboard statistics
- Product list, search and category filtering
- Product creation and editing
- Price and stock updates
- Active status toggling
- Product deletion
- Loading, validation and error states
- Responsive navigation and dark mode

## Rendering Demonstrations

- `/rendering/csr`: Data is loaded by the browser.
- `/rendering/ssr`: Data is loaded by the server for each request.
- `/rendering/ssg`: Data is generated during the production build.

## Production

```bash
pnpm run lint
pnpm run build
pnpm run start
```
