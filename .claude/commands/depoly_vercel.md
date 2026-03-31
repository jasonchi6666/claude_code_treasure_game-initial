# Deploy to Vercel

Deploy this project's frontend to Vercel and report the deployment URL.

## Steps

1. **Check Vercel CLI** — verify `vercel` is installed globally; if not, install it with `npm install -g vercel`.

2. **Build the frontend** — run `npm run build` to produce the `/build` directory (Vite output).

3. **Create or update `vercel.json`** in the project root with the correct configuration for this Vite project:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "build",
     "framework": "vite",
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

4. **Deploy** — run `vercel --prod --yes` (non-interactive, use defaults / existing linked project). Capture stdout.

5. **Extract the deployment URL** from the CLI output (the line starting with `https://`).

6. **Report results** — output the production URL clearly so the user can open it immediately. Also run `vercel inspect <url>` or `vercel ls` to confirm the deployment status (Ready / Error). Show the status to the user.

## Notes

- This project uses **SQLite** (`server/game.db`) on the backend, which is **not compatible** with Vercel's serverless environment. Only the **frontend static build** is deployed. The game UI will load, but API calls (login/register/save score) will fail unless a separate backend is deployed elsewhere.
- If the user has not logged in to Vercel CLI before, instruct them to run `vercel login` first and re-run this command.
- Build output directory is `build` (configured in `vite.config.ts`), not the default `dist`.
