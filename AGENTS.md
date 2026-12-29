# Who Am I

- Edit the homepage in `public/index.html` and its styles in `public/style.css`. Keep the README palette current.
- Keep `public/fonts.js` parser-blocking in the head so the page waits for fonts before showing text.
- Preview with `npx wrangler dev`. Check both themes on mobile and desktop, including keyboard focus.
- Consult [Cloudflare docs](https://developers.cloudflare.com/workers/) before changing Workers configuration.
- Run `npx wrangler types` after changing bindings in `wrangler.jsonc`.

## Commits

- Keep each commit focused on one logical change.
- Split unrelated changes into separate commits.
- Limit the subject line to 50 characters.
- Omit type prefixes such as `feat:`, `fix:`, and `chore:`.
