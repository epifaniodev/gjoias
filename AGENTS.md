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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Storefront architecture

- Keep catalog content in `src/data/products.ts`, reusable storefront UI in `src/components/store/`, and cart calculations in `src/lib/cart.ts` so route files remain composition-only and pricing rules stay testable.

- Keep reference storefront proportions in the semantic storefront classes in `src/styles.css`; presentation-only revisions must preserve catalog and cart behavior.
- Share catalog matching through `src/lib/catalog.ts` so instant search suggestions and the product grid return consistent results.
- Keep benefits autoplay mobile-only, cancellable and disabled by default for reduced-motion visitors to preserve accessible motion controls.
- Share session-only demonstration cart and favorites through StoreProvider above Outlet so navigation between storefront pages retains selections; do not persist customer data in browser storage.
- Keep screenshot-driven page composition in store UI modules and metadata/search validation in route files so all storefront pages remain independently addressable.
- Render PageShell once around Outlet inside StoreProvider in the root layout; page modules contain only their content so header, footer and navigation stay identical across routes.
- Reuse the original home Header and spacious black-and-gold footer inside PageShell so all pages retain the owner's preferred storefront presentation.
- Category navigation clears the prior search and uses the shared catalog matcher; display active categories and result counts so visitors can understand the filtered selection.
- Use one ProductCard appearance and replica-product-grid across home, catalog, categories, favorites and related products; avoid page-specific card variants so the same product remains visually consistent.
- Keep the floating WhatsApp contact in the global shell and its real contact destination in store data; never substitute a fabricated phone number.
