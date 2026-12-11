# Harmonyinn

The feel and the look of the website should be of a 4 star hotel luxury at its finest.

## Run it locally

You need [Bun](https://bun.sh) (or Node.js 22 with npm).

```sh
bun install
bun run dev
```

Then open the address Vite prints (usually http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Starts the development server |
| `bun run build` | Builds the production site |
| `bun run preview` | Runs the built site locally |
| `bun run lint` | Checks the code |
| `bun run test` | Runs the tests |

## Environment variables

| Name | Used for |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | The Supabase project, in the browser |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | The same project, on the server |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin access (keep it secret) |
| `DATABASE_MIGRATION_URL` | Database URL for Drizzle migrations |

Set them in your hosting platform's environment settings, and in a local `.env` file for development.
