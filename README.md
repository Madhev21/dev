# Dev Learning – CCE 2 (Netlify + shared progress)

## Logins
- Student: ID `dev`, password `1007`; then enter a student name.
- Admin: ID `trigger`, password `TRIggER2op` (Admin button on top bar).

## Deploy (Netlify)
This version uses Netlify Functions and Netlify Blobs so progress is shared across different phones/computers. A plain drag-and-drop static deploy is NOT sufficient.

1. Keep all files/folders in this project together.
2. Deploy using Netlify CLI or connect this folder/repository to a Git provider. Netlify must install `@netlify/blobs` from `package.json` and deploy `netlify/functions/data.mjs`.
3. For local testing: `npm install` then `npx netlify dev`.
4. Open the live site and test student login, save progress, close browser, then sign in with the same name on another device.

No Supabase is used. Netlify Blobs usage is subject to the current limits/pricing of the Netlify plan; check Netlify billing/usage. This project does not guarantee zero cost.

## Important limitations
This is intentionally a casual, small-group system. Student/admin credentials are in client-side JavaScript and can be inspected. The data endpoint is not strongly authenticated; anyone who knows the endpoint may be able to read/write student records. Do not use sensitive personal data. Same names share the same profile. Netlify Blobs provides shared persistence, not a guarantee of permanent free hosting.
