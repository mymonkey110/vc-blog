# ADR-0006: Color Scheme & Dark Theme Architecture for SSG Blog Frontend

- **Status**: Accepted
- **Scope**: `src/app/layout.tsx`, `src/app/admin/layout.tsx`, `src/styles/globals.css`, `src/styles/markdown.module.css`, `src/lib/color-scheme.ts`, `src/components/ThemeToggle.tsx`, `src/components/NavigationBar.tsx`, `src/components/Comment.tsx`, `src/components/CCLicense.tsx`

## Context

`vc-blog` has two surfaces sharing `src/app/layout.tsx` (`RootLayout`): the public **Blog Frontend** (`src/app/(pages)/`), which must remain fully statically generated at build time (**ADR-0001**), and the authenticated **Admin Console** (`src/app/admin/`), which contains hardcoded light Tailwind styles and an embedded Vditor editor. Adding a dark theme for readers must preserve full SSG, prevent flash of un-themed content (FOUC), support manual overrides alongside OS preferences, and avoid breaking the Admin Console.

## Decision

1. **Blog Frontend only; Admin Console explicitly isolated to light mode**:
   - Dark theme applies exclusively to **Blog Frontend** (`src/app/(pages)/`) using a warm charcoal ink palette paired with the existing warm paper light palette.
   - **Admin Console** (`src/app/admin/`) stays light-only. Because both surfaces share `RootLayout`, `src/app/admin/layout.tsx` enforces light mode via a scoped light wrapper (`color-scheme: only light` + light token overrides) and forces `<meta name="color-scheme">` to `light` while on `/admin/**` (including in the pre-paint script) so root scrollbars and Radix portals remain light.
2. **SSG-safe `<meta name="color-scheme">` + CSS tokens + blocking FOUC script**:
   - Do not use server-side cookies or request headers to resolve theme, as reading cookies would opt public blog routes out of SSG (violating **ADR-0001**).
   - Declare `<meta name="color-scheme" content="light dark">` in `RootLayout` `<head>` followed immediately by a minimal synchronous inline script that reads `localStorage.getItem('color-scheme')` (`'light'` | `'dark'`) before first paint (or forces `'light'` on `/admin`).
   - Map `<meta name="color-scheme">` to `:root { color-scheme: ... }` in CSS using `:root:has(> head > meta[name="color-scheme"][content="..."])`, pair CSS `light-dark()` color tokens with `@media (prefers-color-scheme: dark)` fallbacks for Baseline Widely Available browsers, and keep Tailwind HSL channel tokens synchronized in `:root`.
3. **Default to OS preference + two-state smart toggle**:
   - First visit follows `prefers-color-scheme` with no stored value.
   - Desktop navigation bar and mobile top bar provide a two-state toggle button (switching to the opposite of the currently rendered scheme). Overrides differing from the OS are stored in `localStorage`; toggling back to match the current OS removes the stored key so the site resumes following OS changes. Stored overrides are never retroactively deleted when the OS later changes to match them.
   - Cross-tab changes stay synchronized via the `storage` event.
4. **Disqus & Markdown media adaptation**:
   - When the effective rendered scheme changes at runtime, `Comment.tsx` remounts Disqus so its auto-detected color scheme updates immediately.
   - Article body images in dark mode receive a subtle brightness attenuation (`brightness(0.88)`, restored on hover) to reduce glare on white technical diagrams while code blocks keep a dark surface with distinct border contrast.

## Considered Options

- **Server-side theme cookie**: Rejected because reading `cookies()` in `RootLayout` forces dynamic rendering and breaks **ADR-0001**.
- **JS `.dark` class only (`next-themes`)**: Rejected in favor of `<meta name="color-scheme">` + native CSS `color-scheme` / `light-dark()` with `prefers-color-scheme` fallbacks, so native browser UI (scrollbars, form controls, initial canvas) adapts cleanly and no-JS visitors still follow their OS preference.
- **Full-site dark mode including Admin Console**: Deferred to a separate iteration because Admin Console has extensive hardcoded light utility classes and Vditor theming complexity.

## Consequences

- Public blog pages remain statically generated (`○` / `●`) in `next build`.
- Adding dark mode to **Admin Console** in the future only requires removing the `/admin` light-only isolation and migrating Admin components and `VditorEditor` to semantic tokens.
- Any new component added to **Blog Frontend** MUST use semantic color tokens (`bg-background`, `bg-surface`, `text-primary-text`, `text-secondary-text`, `text-link`, `border-border`, etc.) rather than hardcoded light colors.
