# SETU — मातृभाषा से English textbook तक

Mobile-first PWA for GHCI 27 (PS2 Accessible Learning). Hindi/Marathi-medium Class 11 students read every textbook sentence at their own level (L1 mother tongue → L6 original English).

**Stack:** React + TypeScript + Vite, Tailwind v4, Framer Motion, canvas-confetti, lottie-react, React Router, Zustand, TanStack Query, vite-plugin-pwa, Dexie.

## Run

```bash
npm install
cp .env.example .env      # VITE_API_MODE=mock works with no backend
npm run dev               # http://localhost:5173  (component demo: /dev)
```

| Command | What |
|---|---|
| `npm run dev` | dev server, also on your Wi‑Fi IP |
| `npm run build` | type-check + production build (CI runs this) |
| `npm run preview` | serve the production build (service worker active) |

### Mock ↔ real API
`.env` → `VITE_API_MODE=real` and `VITE_API_URL=https://your-backend`. Restart `npm run dev`. On Vercel set the same two variables under *Settings → Environment Variables* and redeploy.

## Test on your phone
1. Phone + laptop on the same Wi‑Fi.
2. `npm run dev` → note the **Network:** URL it prints (e.g. `http://192.168.1.7:5173`) and open it in Chrome on the phone.
3. Windows firewall prompt → allow Node on private networks.
4. Offline / install / airplane-mode tests need HTTPS → use the **Vercel URL**, not the Wi‑Fi URL.

### Airplane-mode test (on the Vercel URL)
Open app → open a lesson → reload once → turn on airplane mode → close and reopen the app → home and that lesson must still load.

## Folder ownership
| Folder | Owner |
|---|---|
| `src/components`, `src/api`, `src/store`, `src/db`, `src/lib`, `src/hooks`, `src/screens/{home,learn,write,scan,teacher}` | Member 1 |
| `src/screens/{onboarding,progress,profile}`, `tests/` | Member 4 |
| `src/App.tsx` (router), `src/screens/teacher` | Member 1 |

Shared component docs: **COMPONENTS.md**.

## Git rules
- `main` always works (CI must be green). One feature per branch: `feat/question-cards`, `m4/placement`.
- PR → review → squash merge. No API keys in code (`.env` only).
- Feature freeze **26 Dec 2026**.

## Mock data
`src/api/fixtures/chapter_hi.json` — Laws of Motion, 5 lessons, 12 sentences × 6 levels, 2 questions per paragraph. The mock follows the real learner-model rules (`src/lib/learner.ts`). Reset demo data at `/dev`.
