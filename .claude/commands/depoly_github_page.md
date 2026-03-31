---
description: "Deploy this project's frontend to GitHub Pages and report the live URL"
argument-hint: "[--repo <name>] [--public|--private]"
allowed-tools:
  - Bash
  - Read
  - Write
  - Edit
  - Glob
---

Deploy this project to GitHub Pages. Follow every step below in order. If a step fails, diagnose the problem and fix it before continuing.

## Step 1 — Check prerequisites

Run all checks in parallel:

```bash
git --version
gh --version
node --version
npm --version
```

If `git` is missing: tell the user to install Git from https://git-scm.com and stop.
If `gh` (GitHub CLI) is missing: tell the user to install it from https://cli.github.com and stop.

## Step 2 — Check GitHub login

```bash
gh auth status
```

If not logged in, tell the user to run `gh auth login` and follow the prompts, then re-run `/depoly_github_page`. Stop here.

Get the authenticated username:

```bash
gh api user --jq '.login'
```

Store this as `GITHUB_USER`.

## Step 3 — Ensure the project is a git repo

```bash
git rev-parse --is-inside-work-tree 2>&1
```

If not a git repo, initialise one:

```bash
git init
git add .
git commit -m "Initial commit"
```

## Step 4 — Determine repo name and check for remote

```bash
git remote get-url origin 2>&1
```

If a remote **already exists**, extract the repo name from the URL and skip to Step 5.

If **no remote exists**:
1. Use the current directory name as the default repo name (or use `--repo` argument if provided).
2. Check whether the repo already exists on GitHub:
   ```bash
   gh repo view GITHUB_USER/REPO_NAME 2>&1
   ```
3. If it does NOT exist, create it (default: public, or `--private` if the user passed that flag):
   ```bash
   gh repo create REPO_NAME --public --source=. --remote=origin --push
   ```
4. If it already exists, link it:
   ```bash
   git remote add origin https://github.com/GITHUB_USER/REPO_NAME.git
   git push -u origin HEAD
   ```

## Step 5 — Build the frontend

Check for a `build` or `dist` output directory by reading `vite.config.ts`, `vite.config.js`, `package.json`, or similar config files.

Run the build:

```bash
npm run build 2>&1
```

If the build fails, show the error and stop.

Confirm which directory was produced (`build/` or `dist/`). Use that directory for deployment.

## Step 6 — Install gh-pages if needed

```bash
npm list gh-pages --depth=0 2>&1
```

If not installed:

```bash
npm install --save-dev gh-pages
```

## Step 7 — Deploy to GitHub Pages

Run the deployment using the correct output directory (e.g. `build` or `dist`):

```bash
npx gh-pages -d build 2>&1
```

(Replace `build` with `dist` or whatever output directory was detected in Step 5.)

Wait for the command to complete successfully before continuing.

## Step 8 — Enable GitHub Pages (if needed)

```bash
gh api repos/GITHUB_USER/REPO_NAME/pages 2>&1
```

If Pages is not yet enabled, enable it from the `gh-pages` branch:

```bash
gh api repos/GITHUB_USER/REPO_NAME/pages \
  --method POST \
  -f source.branch=gh-pages \
  -f source.path=/ 2>&1
```

## Step 9 — Report results

Construct and display the live URL:

```
https://GITHUB_USER.github.io/REPO_NAME/
```

Also show:
- GitHub repo URL: `https://github.com/GITHUB_USER/REPO_NAME`
- Remind the user that GitHub Pages may take **1–2 minutes** to become live after the first deployment.
- Note: If this project has a backend (Express, SQLite, etc.), only the **frontend static build** is deployed. API calls will not work unless the backend is hosted separately.
