# KUHRSA Public Website

The public-facing Next.js website for the Kisii University Human Resource Students' Association (KUHRSA). It presents public organization information and provides entry points to the authenticated KUHRSA portal.

## Related repositories

- [KUHRSA Member and Administration portal](https://github.com/hlestakovjames/kuhrsa-portal)
- [KUHRSA backend API](https://github.com/hlestakovjames/kuhrsa-backend)
- [KUHRSA system documentation](https://github.com/hlestakovjames/kuhrsa-documentation)

For project context and implementation ownership, read the documentation repository's [Collaborator Start Here](https://github.com/hlestakovjames/kuhrsa-documentation/blob/main/COLLABORATOR-START-HERE.md) and [system architecture](https://github.com/hlestakovjames/kuhrsa-documentation/blob/main/03-system-architecture/system-architecture.md).

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

Exact dependency versions and scripts are maintained in `package.json` and the lockfile.

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js in the terminal (the default is usually `http://localhost:3000`).

## Production domains and configuration

- Public website: `https://kuhrsa.nexushubgroup.co.ke`
- Member and administration portal: `https://portal.kuhrsa.nexushubgroup.co.ke`
- Central API: `https://api.kuhrsa.nexushubgroup.co.ke`

Set `NEXT_PUBLIC_PORTAL_URL` to the member portal origin. `NEXT_PUBLIC_API_URL` should point to the central API in the Vercel Production environment; retain `http://localhost:3001` for local development. Keep the previous Vercel deployment URLs available during the migration until DNS, API connectivity, login, registration and email flows have been verified.

## Available scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start the built application
npm run start

# Lint
npm run lint
```

## Application responsibilities and content

This repository owns the public website presentation, public navigation and links into the authenticated portal. The public website is a separate application from the authenticated Member and Administration portal.

The current architecture intends routine public organization content to be managed through approved backend content-management capabilities and delivered through public read APIs. The earlier source audit did not verify a complete live CMS/public-content API integration; public content was observed to be authored or locally supplied in the website. Do not describe the CMS or dynamic content delivery as operational until the backend contract and runtime integration are implemented and verified.

Do not move authentication, member administration or privileged business rules into the public website. Those responsibilities belong to the authenticated portal and backend API.

## Engineering rules

- Preserve the public site's established visual identity, responsive behavior and public navigation unless a change is approved.
- Keep public content distinct from private member and administrative data.
- Do not expose credentials, private API tokens or member personal data in public bundles.
- Do not introduce local content as if it were dynamically managed by a CMS.
- Update this README and the central architecture/content-delivery documentation in the same PR when responsibilities or integration behavior change.
- Use feature branches and reviewable PRs; do not push directly to `main`.

## Deployment

Follow the current project-owner deployment process and controlled operations documentation. Do not deploy or change production configuration without explicit approval.

## Published Events & Activities

The public website is the canonical presentation layer for published KUHRSA events and activities. The Events and Activities sections consume the backend's read-only published-record API and populate the site's existing page structures and editorial presentation conventions rather than creating a parallel content experience.

- Events: `/events`, `/events/upcoming`, `/events/calendar`, `/events/featured`, `/events/past`, `/events/category/:slug` and `/events/:slug`.
- Activities: `/activities`, `/activities/current`, `/activities/featured`, `/activities/past`, `/activities/calendar`, `/activities/categories`, `/activities/category/:slug` and `/activities/:slug`.

Both kinds use the shared backend Event domain and public projection; the `kind` field keeps their public sections distinct. The site renders published titles, summaries, descriptions, categories, cover images, featured status, dates and venue information. Existing PageHero, site header/footer, page structures, detail/sidebar conventions and editorial card patterns are reused. Existing curated evergreen Activity initiatives remain part of the Activities experience alongside published administrator-managed records.

Configure the server-side `KUHRSA_API_URL` to the backend origin. The frontend helper falls back to `NEXT_PUBLIC_API_URL` and then a local development URL; use the server-side variable in deployed environments where possible. Drafts and internal participant, attendance, logistics and document data are not public.

Implementation is tracked in the draft [public website PR #3](https://github.com/hlestakovjames/kuhrsa-frontend/pull/3). Its current CI checks pass. Runtime publication testing remains with the project owner; these changes are not merged or deployed.
