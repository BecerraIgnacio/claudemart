# Plan 00 — Project Scaffolding

## Goal
Initialize the project with Next.js (App Router), TypeScript strict, Tailwind CSS, Vitest, and ESLint. Create the folder structure defined in CLAUDE.md. No business logic.

## Depends On
Nothing — this is the foundation.

## Steps

> **Note:** Steps 9–11 are already complete. The existing `layout.tsx` (Space Mono font, dark theme), `globals.css` (OKLCH dark theme variables), and `page.tsx` (full landing page with hero, featured cards, trending grid) must not be overwritten.

1. **Initialize Next.js project**
   ```bash
   npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
   ```

2. **Enable TypeScript strict mode** in `tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "strict": true,
       "paths": { "@/*": ["./src/*"] }
     }
   }
   ```

3. **Install dev dependencies**
   ```bash
   npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
   ```

4. **Create `vitest.config.ts`**
   ```ts
   import { defineConfig } from 'vitest/config'
   import react from '@vitejs/plugin-react'
   import path from 'path'

   export default defineConfig({
     plugins: [react()],
     test: {
       environment: 'jsdom',
       setupFiles: ['./vitest.setup.ts'],
     },
     resolve: {
       alias: { '@': path.resolve(__dirname, './src') },
     },
   })
   ```

5. **Create `vitest.setup.ts`**
   ```ts
   import '@testing-library/jest-dom'
   ```

6. **Add test script** to `package.json`:
   ```json
   "scripts": {
     "test": "vitest run",
     "test:watch": "vitest",
     "type-check": "tsc --noEmit"
   }
   ```

7. **Create folder structure** (empty directories with `.gitkeep`):
   ```
   src/
     app/
       api/
       (auth)/
       (main)/
       (dashboard)/
     components/
       ui/
     lib/
       supabase/
       github/
       validators/
       constants/
     types/
   ```

8. **Create `.env.local.example`**
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   GITHUB_CLIENT_ID=
   GITHUB_CLIENT_SECRET=
   ```

9. ~~Create root layout~~ **DONE** — `src/app/layout.tsx` already exists with Space Mono font and dark class.

10. ~~Create global styles~~ **DONE** — `src/app/globals.css` already exists with full OKLCH dark theme, shadcn integration, and Space Mono font.

11. ~~Create placeholder home page~~ **DONE** — `src/app/page.tsx` already exists with full landing page (HeroBackground, nav, search, featured cards, trending grid, footer).

12. **Update `.gitignore`** — ensure `node_modules`, `.next`, `.env.local` are ignored.

## Files Created
- `package.json`
- `tsconfig.json`
- `next.config.ts`
- `tailwind.config.ts`
- `postcss.config.mjs`
- `vitest.config.ts`
- `vitest.setup.ts`
- `.env.local.example`
- `.gitignore`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`

## Verification
```bash
npm run dev          # App loads at localhost:3000
npm run type-check   # No TS errors
npm run lint         # Clean
npm test             # Vitest runs (no tests yet, should pass)
```
