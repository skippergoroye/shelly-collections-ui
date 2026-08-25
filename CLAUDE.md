# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## ⚠️ Next.js version warning

This repo runs **Next.js 16.2.6**, not the Next.js you were trained on — App Router APIs, conventions, and file structure may differ from your training data. Before writing or changing any routing, layout, data-fetching, or config code, read the relevant page under `node_modules/next/dist/docs/01-app/` first. Do not assume Pages Router or older App Router patterns still apply.

## Commands

```bash
npm run dev          # start dev server
npm run build         # production build
npm run start          # serve production build
npm run lint            # eslint
npm test                  # jest (all tests)
npm run test:watch        # jest --watch
```

Run a single test file: `npx jest path/to/file.test.tsx`. Jest is configured via `next/jest` (see `jest.config.ts`), using `jest-environment-jsdom` and Testing Library. There are currently no test files in the repo yet — `coverage/` is generated output, not source.

Commits are linted by commitlint (`commitlint.config.cjs`) via a husky hook: type must be one of `feat|fix|chore|test|refactor|docs|style|perf|hotfixes|bugfixes`, subject/scope lower-case, no trailing period, header ≤72 chars.

## Architecture

This is an e-commerce platform with two largely independent app surfaces under `app/`, sharing one Redux store and one shared/`ui` component layer.

- `app/(root)/` — public storefront: products listing/detail, cart, checkout (+ Paystack verify/success flow). Prices render in naira (`₦`); the jsPDF receipt in `checkout/success/_hooks/useOrderSuccess.ts` writes `NGN` instead, because jsPDF's built-in Helvetica has no `₦` glyph.
- `app/admin/(auth)/` — admin login (unauthenticated).
- `app/admin/(dashboard)/` — admin dashboard: products, orders, transactions. Protected by `providers/AdminGuard.tsx`, which reads `state.auth.token` from Redux and redirects to `/admin/login` if absent.

**Per-route colocation convention** (used throughout `app/`): each route folder keeps its own `_components/`, `_hooks/`, `schemas/`, `types/`, `constants/`, `_data/` next to `page.tsx` rather than centralizing them. When asked to move page logic into a hook, create/extend a hook in that route's `_hooks/` folder (see `app/admin/(dashboard)/products/_hooks/useProducts.ts` or `app/(root)/checkout/success/_hooks/useOrderSuccess.ts` as reference shapes) and have `page.tsx`/the component just consume it.

### State & data fetching (Redux Toolkit + RTK Query)

- `redux/app/store.ts` combines: `auth` (persisted via `redux-persist`, whitelisting `token`/`user`), `cart`, and the RTK Query `api` reducer.
- `redux/features/api/apiSlice.ts` is the single base `createApi` instance (`reducerPath: "api"`, empty `tagTypes`/`endpoints`). All feature APIs are built by calling `.enhanceEndpoints({ addTagTypes: [...] }).injectEndpoints({...})` on this same `apiSlice` — never create a second `createApi` instance. Its `baseQuery` attaches the `Authorization: Bearer <token>` header from `state.auth.token` and, on a `401`, dispatches `logout()` and hard-redirects to `/admin/login`.
- Feature slices/APIs live under `redux/features/<domain>/` (e.g. `redux/features/admin/products/adminProductApi.ts`), each exporting the generated RTK Query hooks (`useGet...Query`, `use...Mutation`) used directly by page-level `_hooks`.

### Shared UI components — read before building any new UI

Per `AGENTS.md`, always check these first instead of writing new markup:

- **Tables**: copy the pattern in `components/shared/DataTable.tsx` (wraps shadcn `Table` + `@tanstack/react-table`, with built-in search, `FilterSheet`/date-range filtering, and pagination). See `app/admin/(dashboard)/products/_components/ProductTable.tsx` for a consumer example. Use the shadcn DataTable primitives (`components/ui/dataTable.tsx`, `components/ui/table.tsx`) underneath, not a bespoke `<table>`.
- **Buttons**: always use `SubmitButton` (`components/shared/SubmitButton.tsx`), never a raw `<button>` or bare shadcn `Button`. It wraps shadcn `Button`, adds `isLoading`/`loading`/`loadingText` states and a `clickFn` prop.
- **Form fields**: use `CustomFormField` (`components/shared/CustomFormField.tsx`), driven by `FormFieldType` (`INPUT`, `TEXTAREA`, `PHONE_INPUT`, `SELECT`, `CHECKBOX`, `DATE`, `DATE_PICKER`, `RADIO`) and `react-hook-form`'s `Control`/`useController`. If a needed variant doesn't exist, check the shadcn docs, build it, and add the new case into this same file rather than creating a parallel form-field component.

shadcn config (`components.json`): style `radix-nova`, base color `neutral`, aliases `@/components`, `@/components/ui`, `@/lib`, `@/hooks` — install new shadcn primitives into `components/ui/`, keep app-specific composites in `components/shared/` or `components/common/`.

### Path aliases

`@/*` maps to the repo root (`tsconfig.json`). Use `@/...` imports rather than deep relative paths.
