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

## Website architecture
- Mount seasonal snowfall once in the shared root, with a client-side UTC date window and reduced-motion guard; this keeps every page consistent and expires open tabs without redeploying.
- Keep each requested content page as a separate TanStack leaf route with its own head metadata; the root provides shared navigation and footer so all pages remain consistent.
- Store original website media as physical files under public/images/{logo,client,jewelry,gallery} with original filenames and local /images/ paths in the shared photo mapping; this keeps source exports independent of image CDNs while preserving classifications and quality.
- Contact inquiries submit through a server function into the contact_submissions table (no public access); Resend owner notifications use a verified sending domain, fixed server-side sender/recipient, and explicit activation after DNS review.
- Generate sitemap and canonical URLs from the public site origin; update that origin and sitemap when a permanent production domain is assigned.

- Keep the optimized homepage video as actual tracked MP4 bytes at public/videos/homepage-jewelry-hero.mp4, referenced by /videos/homepage-jewelry-hero.mp4; local public media keeps source exports and independent deployments portable. The hero video markup is emitted as raw HTML (HomeHero.tsx) so SSR output carries native muted/autoplay attributes that React omits; keep the poster fallback and reduced-motion pause.
