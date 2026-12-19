# Servync

## Database setup (Supabase)

1. Create a project at https://supabase.com/dashboard (free plan is fine).
2. SQL Editor → New query → paste all of `supabase/setup.sql` → **Run**.
3. Authentication → URL Configuration: set **Site URL** to `https://servync.aplica.biz` and add
   `https://servync.aplica.biz/**` and `http://localhost:8080/**` to **Redirect URLs**.
4. Project Settings → API: copy the **Project URL** and the **anon public** key into
   - `.env.local` for local work (see `.env.example`), and
   - Vercel → Project Settings → Environment Variables as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then redeploy.
5. Make yourself admin (lets you verify workers):
   `insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';`
   To verify a worker, set `verification_status` to `verified` in Table Editor → `worker_profiles`.

Schema changes go in a new file in `supabase/migrations/`; then run `sh supabase/build-setup.sh` to refresh `setup.sql`.

Note: free Supabase projects pause after 7 days without traffic and can only be restored for 90 days.

---

# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/6c4c215c-37ec-4942-856b-b5c95421e7e1

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/6c4c215c-37ec-4942-856b-b5c95421e7e1) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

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

Simply open [Lovable](https://lovable.dev/projects/6c4c215c-37ec-4942-856b-b5c95421e7e1) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
