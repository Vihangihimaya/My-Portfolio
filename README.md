
Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/cccaca40-d386-449c-bde7-79e77e1b4ec3) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

---

# Himaya Meedumee – Portfolio

React + TypeScript portfolio built with Vite, Tailwind CSS, shadcn/ui, Framer Motion, and tsparticles.

## Tech stack

- React 18 + TypeScript (Vite)
- Tailwind CSS (dark mode: class)
- shadcn/ui (Radix primitives)
- Framer Motion (animations)
- React Icons / Lucide Icons
- tsparticles (hero background)

## Dependencies installed

Runtime:
- framer-motion
- react-icons, lucide-react
- react-router-dom
- @tanstack/react-query
- react-hook-form, zod
- date-fns
- embla-carousel-react
- recharts
- sonner, vaul
- tsparticles, react-tsparticles, tsparticles-slim
- shadcn/ui + Radix UI packages (@radix-ui/*)

Dev/Build:
- vite, @vitejs/plugin-react-swc
- typescript
- tailwindcss, postcss, autoprefixer, tailwindcss-animate
- eslint (+ plugins)

## Run locally (Windows PowerShell)

```powershell
npm install
npm run dev
```

## Build and preview

```powershell
npm run build
npm run preview
```

## Deploy to Vercel

1. Push to GitHub.
2. Import the repo at https://vercel.com/new.
3. Framework: Vite, Build: `npm run build`, Output: `dist`.
4. Deploy.

CLI:
```powershell
npm i -g vercel
vercel login
vercel --prod
```

## Push to GitHub

```powershell
git add .
git commit -m "chore: update portfolio and docs"
git push origin main
```

If starting from scratch (no repo yet):

```powershell
git init
git branch -M main

# Create a Node .gitignore
npx gitignore node

git add .
git commit -m "feat: initial React site (with GoFileHelper)"

# Create an empty GitHub repo (no README/license), then set your remote
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```
