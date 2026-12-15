# Bera Labs website

This is a statically rendered Next.js App Router site built with React, TypeScript, Tailwind CSS and local variable fonts. The contact editor works in the browser. There is no account service, database, analytics integration or email backend.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local website](http://localhost:3000). Run `pnpm lint`, `pnpm typecheck` and `pnpm build` for validation. Use `pnpm start` after a successful build to inspect the production version.

## Routes and content

Dutch uses the unprefixed routes and English uses `/en`. The switcher keeps the current page and contact topic, and saves the language in the `bera-language` cookie for one year. Returning English visitors are redirected from `/` to `/en`. Other explicit URLs retain their language.

[Page IDs and public paths](lib/home/locales.ts) drive the English routes, language links and sitemap. [The shared renderer](components/pages.tsx) selects the content and metadata. See [the homepage dictionaries](lib/home) and [product demonstrations](lib/products.ts). The former website-builder URL redirects to Websites. The site uses the original three-layer illustration and brand symbols.

[Concept photography and generation prompts](assets/home/README.md)

## Configuration

- Edit [lib/pricing.ts](lib/pricing.ts) for the plans on `/pricing` and `/en/pricing`. Enter euro amounts excluding VAT. The opening prices use the lowest price for each service. Keep the Dutch and English inclusions in sync. Core, Pulse, Echo and Flow prices are indicative monthly amounts until launch.
- Manage the short name, full company name and product records in [lib/site.ts](lib/site.ts). The logo and product marks are rendered in [components/identity.tsx](components/identity.tsx). Update [the favicon](app/icon.svg) if changing the logo.
- [app/globals.css](app/globals.css) defines the shared design tokens, grid, navigation and product themes. Product artwork lives beside the components that use it.
- Websites is available. The three software products start with `availability: { state: "in-development" }`. When a real destination exists, use `{ state: "early-access", url: "…" }` or `{ state: "available", url: "…" }` with the verified product URL. Review the product copy and examples before changing status.
- Adding a product to the registry feeds navigation, the catalog, contact topics, generated routes, and sitemap. Add the matching theme, hero, preview, demo controls, connection copy and scenario. The typed product maps identify the content that needs a new entry. Review the homepage’s section links, solution labels and three-layer illustration separately.
- Copy [.env.example](.env.example) to `.env.local` for local configuration. Rebuild after changing values.
- Set `SITE_URL` to the final public origin including the protocol. Without it, indexing is disabled and the sitemap is empty to avoid publishing a guessed domain.
- Set `NEXT_PUBLIC_CONTACT_EMAIL` to a verified public inbox to enable the email draft action. The visitor still sends the message in their email app. Without this setting, the editor offers local text download and copy only. [The message editor](app/contact/message.tsx) contains the integration point for future delivery.

## Before launch

Confirm the company identity, product availability and contact details. Replace the marked privacy and terms drafts with reviewed text. The website concepts, conversations and product data are illustrative. They do not describe clients or measured results.

[Image sources and prompts](assets/README.md)
