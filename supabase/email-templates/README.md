# Auth email templates

Supabase stores Auth email templates in the dashboard, not in the database, so
they are kept here as the source of truth and pasted in manually.

| File | Supabase template | Subject |
| --- | --- | --- |
| `confirm-signup.html` | Authentication → Emails → **Confirm signup** | `Confirm your Greedy Adventures account` |
| `recovery.html` | Authentication → Emails → **Reset password** | `Reset your Greedy Adventures password` |

## How to apply

1. Open <https://supabase.com/dashboard/project/xeycenrifisdwhpyelwd/auth/templates>
   (Authentication → Emails).
2. Select **Confirm signup**, set the subject above, and replace the message body
   with the contents of `confirm-signup.html`.
3. Select **Reset password**, set the subject above, and paste
   `recovery.html`.
4. Save each template.
5. Trigger one real sign-up and one real "forgot password" against the deployed
   app and check both render and both links work.

## Rules these templates follow

- `{{ .ConfirmationURL }}` is used unchanged and appears in the button and the
  copyable fallback link. Do not replace it with a hand-built URL: the app's
  `/auth/callback` route handles both the `code` and `token_hash` forms.
- Everything is inline CSS on table cells. Gmail, Outlook and Apple Mail strip
  `<style>` blocks and ignore web fonts, so the wordmark uses an `Arial Narrow`
  stack with letter spacing rather than League Gothic.
- No images or tracking pixels. Remote assets are often blocked, can delay
  delivery, and are unnecessary for a confirmation mail.
- The message states that this is an independent assignment build, matching the
  rest of the app.
- Colours follow the site: `#f4f3ef` page, `#0a0a0a` text and button, `#e4e1d8`
  border.

## Known limits

- The assessment sender is `Kaustubhjadhav0043@gmail.com`, so the mail shows a
  Gmail address, not a Greedy Adventures domain. A custom domain and Resend
  would fix that.
- Outlook desktop ignores `border-radius`; the button renders as a black
  rectangle there. Content and link are unaffected.
- Gmail can route these to spam. Ask recipients to check spam or mark "not
  spam" during the assessment.
