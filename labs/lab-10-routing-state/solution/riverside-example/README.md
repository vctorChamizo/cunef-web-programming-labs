# REFERENCE ONLY — do not copy for your own submission.

This is the full Riverside FC SPA for Lab 10: the Block I visuals, Block II data, React Router, an `AuthContext` like the one in the deck, real JWT login against the bundled API and a protected tickets page. The `backend/` folder is bundled here, so everything runs from this single directory.

What it shows, mapped to the lab:

| Lab 10 | Riverside |
| --- | --- |
| `main.jsx`: `BrowserRouter` → `AuthProvider` → `App` | Same composition, router imported from `react-router` |
| `AuthContext` with `{ isLoggedIn, signIn, signOut }` and the token in `localStorage` | Same value, plus `token` for the tickets requests. `signIn` asks the API for a real JWT instead of storing a simulated one |
| `<Protected>` with `<Navigate to="/login" replace />` | Protects `/tickets` |
| `UserDetail` with `useParams` and an effect on `[id]` | `PlayerDetail` on `/squad/:id`; the previous and next links change `id` and repeat the request |
| Axios client from Lab 9 | `src/api.js`, with `VITE_API_URL` or the `/api` proxy |

## Demo logins

| Email | Password | Role |
| --- | --- | --- |
| ana@example.com | password1 | member |
| coach@riverside.fc | adminpass1 | admin |

## Start the backend first

```bash
cd backend
npm install
npm start     # http://localhost:3000
```

## Then start the frontend

```bash
# from labs/lab-10-routing-state/solution/riverside-example/
npm install
npm run dev   # http://localhost:5173
```

Vite proxies `/api/*` → `http://localhost:3000/*`, so there are no CORS issues in development.

Routes: `/`, `/fixtures`, `/squad`, `/squad/:id`, `/tickets` (protected: log in first) and `/login`.
