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
npm run dev
npm run build
npm run start
npm run lint
```

## Application responsibilities and content

This repository owns the public website presentation, public navigation and links into the authenticated portal. The public website is a separate application from the authenticated Member and Administration portal.

Routine public organization content is intended to be managed through approved backend content-management capabilities and delivered through public read APIs. Do not describe CMS delivery as operational until the backend contract and runtime integration are implemented and verified.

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

## CMS private page preview

The `/preview/[token]` route fetches an explicitly granted page revision server-side from the CMS public preview API. It renders within the existing public route-group layout and reuses the shared `PageHero` component. Preview pages are dynamic, no-store and noindex/nofollow; the backend grant expires after 30 minutes. Configure `CMS_API_URL` or `NEXT_PUBLIC_API_URL` for the API origin in the server environment. Never place API credentials in the public frontend.

## Published CMS standard pages

The root dynamic slug route resolves published CMS standard pages only when no existing static route matches. Existing specialized routes retain precedence and their current implementation. CMS slug resolution defaults to the verified organization code `KUHRSA`; `CMS_ORGANIZATION_CODE` is a server-only override. Public reads use a 60-second revalidation window. Runtime review requires the companion backend API and portal controls to be available in a non-production environment.


## Page-specific CMS imagery

Published CMS standard pages and secure page previews support a page-specific hero image and optional images on individual structured sections. These fields are populated from published media assets managed in the authenticated portal. The existing `PageHero` component and section card layout are reused; pages without a selected image continue to use the current default hero image and existing content presentation.

The public frontend only reads published CMS content. Image URLs must belong to the configured Neon public-media bucket, which is allowed in `next.config.ts` for Next.js image optimization. Do not add Neon storage credentials to this public application. Page preview routes remain no-store and noindex/nofollow.
