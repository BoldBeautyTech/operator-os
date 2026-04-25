# Operator OS

By FuturIQ Institute. The operating system for AI Operators.

Operator OS is a founder operating system for weekly execution, flow libraries, mentor support, asset management, pipeline visibility, live rooms, progress tracking, and settings.

## Local Development

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Required Environment Variables

```bash
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
```

## Deployment

Deploy on Vercel. Add the required environment variables in the Vercel project settings before promoting a production deployment.

## Stack

- Operator OS
- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Clerk
- Supabase
- Anthropic SDK
