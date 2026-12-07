# Authentication pages

From `fronted`, run `npm ci` and `npm run dev`. Open `/login` or `/register` at the URL printed by Vite.

Both forms use the `.auth-page` styles in `src/style.scss`. Edit that rule to update their layout, colors, or keyboard focus indicators together.

The registration form sends `username`, `email`, and `password` as JSON to `POST /api/auth/register`. All three fields are required.
