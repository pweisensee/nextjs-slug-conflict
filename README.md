# Reproduction: `next build` misses dynamic slug conflicts when sibling routes have different leaf segments

## Bug

`next build` exits 0 when sibling App Router routes at the same path level use **different dynamic segment names**, as long as they have different leaf segments. The server then crashes on every startup.

## Route structure

```
app/api/items/[item_id]/details/route.ts       ← slug: item_id
app/api/items/[parent_item_id]/purge/route.ts  ← slug: parent_item_id (conflict!)
```

## Steps to reproduce

```bash
npm install
npm run build   # exits 0 — no error reported
npm start       # crashes immediately
```

## Expected build output (current — wrong)

```
✓ Compiled successfully
├ ƒ /api/items/[item_id]/details
├ ƒ /api/items/[parent_item_id]/purge   ← printed without error
```

## Crash on `next start`

```
Error: You cannot use different slug names for the same dynamic path
  ('item_id' !== 'parent_item_id').
```

## Why it happens

`validateAppPaths` (build-time) normalizes routes by replacing slug names with a wildcard and only checks for duplicate full paths. Because `details` and `purge` are different leaf segments, the routes normalize to different strings — no conflict detected.

At runtime, `getSortedRoutes` builds a trie and enforces that all dynamic segments at the same tree depth share the same name, regardless of leaf. It catches the mismatch immediately.

You can verify the gap:

```js
const { validateAppPaths } = require('next/dist/build/validate-app-paths');
const { getSortedRoutes } = require('next/dist/shared/lib/router/utils/sorted-routes');

const routes = [
  '/api/items/[item_id]/details',
  '/api/items/[parent_item_id]/purge',
];

validateAppPaths(routes);  // no error — build passes
getSortedRoutes(routes);   // throws — runtime crashes
```
