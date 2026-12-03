<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Entry rules (accepted name, candle hold duration, unlock flag) live in `src/lib/birthday.ts`; routes import them. Why: one tested place for the rules.
- Pages after the name screen check `isUnlocked()` in an effect and redirect to `/`. Why: the gate is client-side session state, not accounts.
- Never put the accepted name in page titles or meta tags. Why: it would give the answer away.
- Quiz questions, accepted answers, replies and the farewell text live in `src/lib/quiz.ts`; `/surprise` only renders them and asks `checkAnswer`. Why: one tested place for the quiz rules.
- Pictures are the user's uploads, stored as `src/assets/*.asset.json` pointers; never generate images for this site. Why: the user rejected AI-generated pictures.
- Sound effects are synthesised with Web Audio in `src/lib/sounds.ts`, played from event handlers only. Why: no audio files, and browsers block sound without a user gesture.
