# Shipping Services — Shipping2 reconstruction

A public-site reconstruction in React, TypeScript, TanStack Start, Vite, and Tailwind CSS. The supported framework is retained. No customer or administrator authentication is added.

## Development

```sh
bun install
bun run dev
bun run test
```

## Public content

Home, About, Services, Contact, Blog, Privacy Policy, and nine articles are preserved in English, Arabic, and Chinese. The original compiled CSS is the design reference. Original public markup is sanitized structured data, not recovered application source. React provides navigation, languages, FAQ, mobile menu, and WhatsApp controls.

## Contact limitation

Original message delivery is unavailable. Valid submission does **not** store or send details or claim success. It offers a WhatsApp draft that the visitor explicitly opens and sends. No private APIs, keys, or original backend are used.

## Vercel deployment

- Install: `bun install`
- Build command: `bun run build:vercel`
- Framework preset: Other; use Vercel's generated Build Output API directory `.vercel/output`.
- Do not add an SPA catch-all rewrite; TanStack Start handles deep links.
- Keep generated `.vercel/output` out of source control.

The Nitro Vercel preset produces deployment output for an independent Vercel deployment.

After compilation the export script writes the eight original photographs into `.vercel/output/static` at the asset-pointer paths. A deployed copy serves photographs itself, not through a private preview URL. By default this build-only step downloads public images from Shipping2. For a fully independent build, set `SHIPPING_ASSET_SOURCE_DIR` to a folder containing all eight original photograph filenames. Missing images fail deployment instead of silently breaking.

Google Fonts remains external. No deployment to a live Vercel account has been performed or verified. See `RECONSTRUCTION_REPORT.md` for verification and limitations.
