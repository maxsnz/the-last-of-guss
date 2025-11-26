# The Last of Guss

## Requirements

- **Node.js 22** (required)

## Local Development

1. Set up the database manually
2. Create `.env` file based on `.env.example` template
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run Prisma migrations:
   ```bash
   npm run prisma:migrate
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

## Production

1. Set up the database manually
2. Create `.env` file based on `.env.example` template
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run Prisma migrations:
   ```bash
   npm run prisma:migrate
   ```
5. Build the project:
   ```bash
   npm run build
   ```
6. Start production server:
   ```bash
   npm run start
   ```

## Environment Variables

- `DATABASE_URL` (required) - PostgreSQL database connection string
- `JWT_SECRET` (required) - Secret key for JWT token signing
- `COOLDOWN_DURATION` (required) - Cooldown duration in seconds (default: 30)
- `ROUND_DURATION` (required) - Round duration in seconds (default: 60)
- `NODE_ENV` (optional) - Environment mode: `development` or `production` (default: `development`)
- `BACKEND_PORT` (optional) - Backend server port (default: 4000)
- `FRONTEND_PORT` (optional) - Frontend dev server port (default: 5173)

