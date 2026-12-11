<div align="center">

# CampusStore

**Everything you need between lectures, one tap away.**

A campus essentials browsing app for students at Uniworld 1 & 2, Electronic City, Bengaluru.

![Expo](https://img.shields.io/badge/Expo-58-181818?style=for-the-badge&logo=expo&logoColor=D8FF54)
![React Native](https://img.shields.io/badge/React%20Native-0.88-181818?style=for-the-badge&logo=react&logoColor=C575F8)
![TypeScript](https://img.shields.io/badge/TypeScript-6-181818?style=for-the-badge&logo=typescript&logoColor=D8FF54)
![Milestone](https://img.shields.io/badge/Milestone-10%20of%2010-C575F8?style=for-the-badge)

</div>

---

## Screenshots

<div align="center">

**Dark mode**

| Home | Late for class + Trending | Fresh Drops |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-top.jpg" width="240" alt="Dark Home screen with confused cat sticker next to the headline" /> | <img src="docs/screenshots/trending.jpg" width="240" alt="Late for class card with watch cat and live trending products" /> | <img src="docs/screenshots/home-bottom.jpg" width="240" alt="Shop by Category and Fresh Drops banner with snacking cat" /> |

**Product sheet**

| Opens at half height | Swiped up to full screen | Related products and ADD |
| :---: | :---: | :---: |
| <img src="docs/screenshots/sheet-half.jpg" width="240" alt="Product sheet opened at half height" /> | <img src="docs/screenshots/sheet-full.jpg" width="240" alt="Product sheet expanded with details and tags" /> | <img src="docs/screenshots/sheet-related.jpg" width="240" alt="Product sheet scrolled to related products with ADD placeholder" /> |

**Light mode**

| Home | Product sheet | Cart, coming soon |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-light.jpg" width="240" alt="Light Home screen" /> | <img src="docs/screenshots/sheet-light.jpg" width="240" alt="Light product sheet for Maggi" /> | <img src="docs/screenshots/cart-light.jpg" width="240" alt="Cart tab coming soon page with wallet cat sticker" /> |

</div>

## Demo videos

Each video is under 45 seconds, recorded from the code at that assignment's tag. A1 to A3 were recorded from the web build; A4 and A5 run natively on an Android emulator in Expo Go, with code shown in an editor view read straight from the tagged files with real line numbers. A6 to A8 are database milestones, so their videos show the tagged SQL, the Supabase SQL Editor and Table Editor results, and live curl requests made with the publishable key (redacted). They show the app in a phone frame with step captions, the real folder structure, code snippets read straight from the tagged source, and the network requests captured live while recording (API calls, image hosts and console errors).

| Assignment | Video | What it covers |
| --- | --- | --- |
| A1 | [a1-demo.mp4](docs/demos/a1-demo.mp4) | Home layout, `TextInput`, header row code, `ScrollView`, no API calls |
| A2 | [a2-demo.mp4](docs/demos/a2-demo.mp4) | Controlled search and preview, clear button, `Category` type, `CategoryCard` grid, tap alert, catalog API request |
| A3 | [a3-demo.mp4](docs/demos/a3-demo.mp4) | Stack and tabs structure, `router.push` to `/category/[id]`, header title, Category not found, Back, catalog API request |
| A4 | [a4-demo.mp4](docs/demos/a4-demo.mp4) | Runs natively on Android in Expo Go: Metro bundling, `Product` type, `ProductCard` props, `products.filter`, `ScrollView` + `map`, native ADD alert, per aisle products |
| A5 | [a5-demo.mp4](docs/demos/a5-demo.mp4) | Runs natively on Android in Expo Go: two column `FlatList` code, odd last card, native ADD alert, `ListEmptyComponent`, Category not found, final project tree |
| A6 | [a6-demo.mp4](docs/demos/a6-demo.mp4) | `schema.sql` tables, keys, `CHECK` and RLS, the controlled constraint tests, all 11 PASS results from the SQL Editor, and the committed `database/` folder |
| A7 | [a7-demo.mp4](docs/demos/a7-demo.mp4) | Re-runnable `seed.sql`, the manual Table Editor insert (id 55, 51 records), and SQL Editor results for `ILIKE`, `JOIN`, `LEFT JOIN` + `count` and the targeted image `UPDATE` with its check |
| A8 | [a8-demo.mp4](docs/demos/a8-demo.mp4) | Read-only grants and RLS policies, all 13 PASS checks from `a8-verify.sql`, live curl reads with the publishable key (8 / 51 / 7 / 29 rows), and guest writes denied with `42501` while the price stays ₹75 |
| A9 | [a9-demo.mp4](docs/demos/a9-demo.mp4) | Web build at phone size: `utils/supabase.ts`, `.env.example` and the one category request, live categories, `useEffect` fetch code, `/category/11` navigation, a category renamed in Supabase, error card with Try again, empty state |
| A10 | [a10-demo.mp4](docs/demos/a10-demo.mp4) | Tap a live category, loading state, both Supabase requests leaving together, the `Promise.all` and `maybeSingle()` code, 5 live products with an odd last card, the spacer cell code, product sheet, not found, empty aisle, request error with Try again, and the project tree with no local data |

On the web build, `Alert.alert` does nothing, so the app uses `window.alert`. Browser dialogs cannot be screen recorded, so the A2 video draws that alert's text as an on-screen dialog.

## What is built

### Assignment 1: Static Home shell

| Area | What you see | Built with |
| --- | --- | --- |
| Header | Avatar, app name, tagline "Ready for your next class", menu button | `View` row with `flexDirection: 'row'` |
| Location | Uniworld 1 & 2 Hostels, Electronic City, Bengaluru, plus an "Open till 10 PM" sticker | Nested `View` and `Text` |
| Headline | "What do you need for class *today?*" | `Text` with a nested italic accent |
| Search | Rounded search bar with a descriptive placeholder | Uncontrolled `TextInput` |
| Hero card | Tilted lime CAMPU$ card with stickers | `transform: rotate` and layered `View`s |
| Info tiles | Opening time, pickup point, time to hostel | Three flex tiles in a row |
| Shop by Category | Section title, NEW tag and intro text | Inside the `ScrollView` |
| Promo | Fresh Drops banner and Start Your Semester sign off | Static styled blocks |

Everything sits in a `SafeAreaView`, all styles live in `StyleSheet.create`, and every string is wrapped in `Text`.

### Assignment 2: Interactive Home and category grid

| Requirement | How it is built |
| --- | --- |
| Controlled search | `searchQuery` state with `useState`, bound to the `TextInput` through `value` and `onChangeText` |
| Clear button | A ✕ `Pressable` that only renders while the input is not empty, and resets `searchQuery` to `''` |
| Search preview | "Searching for “…”" appears only when `searchQuery.trim()` is not empty. Nothing is filtered yet |
| Category data | `src/data/categories.ts` exports the `Category` type `{ id, name, image }` and 8 campus categories |
| Reusable card | `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`, and renders an image, the name and an accessible `Pressable` |
| Data driven grid | Home renders `categories.map(...)` with `key={category.id}` in a 2 column grid built with `flexWrap` |
| Tap feedback | Tapping a card shows an alert with that category's name (`Alert.alert` on phones, `window.alert` on web) |

### Assignment 3: Category navigation

| Requirement | How it is built |
| --- | --- |
| Stack and tabs | `src/app/_layout.tsx` is the root `Stack`. `src/app/(tabs)/_layout.tsx` renders the native tab bar with Home, Explore and Cart |
| One dynamic screen | `src/app/category/[id].tsx` serves every category. There are no per category screen files |
| Navigation | Tapping a `CategoryCard` calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` |
| Reading the ID | `useLocalSearchParams<{ id: string }>()` reads the ID, and `categories.find((item) => item.id === id)` looks up the category |
| Title and placeholder | `Stack.Screen` sets the header title to `category?.name ?? 'Category'`. The screen shows the category photo, name, ID and a "Products coming next" card |
| Invalid ID | `/category/999` shows a "Category not found" view with a Back to Home button instead of crashing |
| Back | The header back arrow returns to Home with the tabs, search and grid as they were |

**Navigation flow:** Home tab → tap a category card → `/category/[id]` opens on top of the tabs in the root Stack → back arrow → Home.

### Assignment 4: Product data and reusable cards

| Requirement | How it is built |
| --- | --- |
| Product model | `src/data/products.ts` exports `Product = { id, categoryId, name, price, quantity, image }` with a numeric `price` |
| Catalog | 51 campus products across all 8 categories, at least 4 per category, and every `categoryId` matches a real `Category.id` |
| Reusable card | `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`, and shows the photo, name (2 lines max), pack size, ₹ price and an ADD button |
| Filtering | The category screen runs `products.filter((product) => product.categoryId === id)` and renders the matches with a `ScrollView` and `.map`, keyed by `product.id` |
| ADD placeholder | ADD shows a product specific alert such as "Lizol Floor Cleaner, ₹199 · 750 ml, Cart is coming soon". There is no cart state |
| Unknown category | `/category/999` still shows "Category not found" |

Prices live in the data as numbers. The ₹ sign is only added in the UI. Tapping a card body opens the product sheet with the description and related items.

### Assignment 5: FlatList catalog and empty or invalid states

| Requirement | How it is built |
| --- | --- |
| FlatList | `category/[id].tsx` renders `categoryProducts` with `FlatList`: `data`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}` and `numColumns={2}` |
| Two column grid | `columnWrapperStyle` spaces each row, and every cell is 48.5% wide, so an odd last card keeps its width instead of stretching |
| Header | `ListHeaderComponent` shows the aisle photo, category name and product count |
| Valid but empty | `ListEmptyComponent` shows "No products yet" with the watch cat for a real category with zero products |
| Unknown ID | `/category/999` shows a separate "Category not found" view with Back to Home |
| ADD | Still a product specific alert only. There is no cart |

**Empty category check:** a temporary `test-empty` category was added to `categories.ts`, opened at `/category/test-empty`, and removed again before committing, as the brief allows.

| Product grid (odd count) | Valid empty category | Unknown ID |
| :---: | :---: | :---: |
| <img src="docs/screenshots/category-grid.jpg" width="220" alt="Laundry and Cleaning grid with 5 products, last card keeps half width" /> | <img src="docs/screenshots/category-empty.jpg" width="220" alt="Test Empty Aisle showing No products yet" /> | <img src="docs/screenshots/category-not-found.jpg" width="220" alt="Category not found view for ID 999" /> |

### Assignment 6: Supabase database

The catalogue now has a PostgreSQL home in a Supabase project. The app still reads its local arrays at this milestone; the live switch comes in A9 and A10.

```mermaid
erDiagram
    category ||--o{ products : "has many"
    category {
        bigint id PK
        text name "unique, not null"
        text image "not null"
        timestamptz created_at
    }
    products {
        bigint id PK
        bigint category_id FK
        text name
        text image
        text quantity "pack size, e.g. 500 ml"
        numeric price "price >= 0"
        integer stock "default 0, >= 0"
        boolean is_available "default true"
        timestamptz created_at
    }
```

- **One to many:** one category holds many products, and every product belongs to exactly one category through `products.category_id`.
- **No orphans:** `category_id` is `NOT NULL` and references `category.id`. `ON DELETE RESTRICT` blocks deleting a category that still has products, and `ON UPDATE CASCADE` keeps references in step if an ID changes.
- **Valid prices:** `price` is `numeric(10, 2)` with `CHECK (price >= 0)`. It stores a number, not a string with a rupee sign.
- **Quantity vs stock:** `quantity` is the pack size shown on the card (500 ml); `stock` is how many packs the shop holds (default 0, never negative).
- **IDs:** both tables use `bigint` identity keys, so the database generates IDs.
- **Security:** RLS is on for both tables with no policies yet, and default client grants are revoked. Nobody outside the database can read or write until A8 adds read-only access.

Files: [`database/schema.sql`](database/schema.sql) creates the tables. [`database/tests/a6-constraints.sql`](database/tests/a6-constraints.sql) runs the controlled tests (generated IDs, duplicate and missing names, negative price, invalid category, blocked delete, RLS enabled) and removes its test rows afterwards.

**Test evidence.** All 11 controlled tests pass in the SQL Editor:

<img src="docs/screenshots/a6-constraint-tests.png" alt="A6 constraint tests, 11 PASS rows" width="720" />

From outside, the Data API confirms the tables exist but stay closed to the public key until A8:

```text
GET  /rest/v1/category?select=id   401  42501 permission denied for table category
GET  /rest/v1/products?select=id   401  42501 permission denied for table products
POST /rest/v1/category             401  42501 permission denied for table category
```

### Assignment 7: Seed data and SQL queries

The original campus catalogue now lives in Supabase: **8 categories and 51 products**.

- **Batch seed:** [`database/seed.sql`](database/seed.sql) inserts the 8 categories and 50 products. Each product finds its category by **name** with a `JOIN`, so the seed never assumes IDs are 1, 2, 3 (in this project they start at 4, because the A6 tests used the first few).
- **No duplicates:** categories use `ON CONFLICT (name) DO NOTHING` and products use `WHERE NOT EXISTS`, so running the seed twice adds nothing.
- **Manual insert:** Dark Fantasy Choco Fills was left out of the seed and added by hand in Table Editor, choosing Late Night Snacks from the foreign key dropdown. It became row 55.
- **Odd counts for later UI tests:** Late Night Snacks 11, Stationery 7, Laundry & Cleaning 5.
- **Data quality:** numeric prices, pack sizes such as `500 ml` or `Pack of 10`, and HTTPS photos. Steel Scissors was seeded with a placeholder clearly labelled *Temporary photo*, which query 7a then replaces.

<p>
  <img src="docs/screenshots/a7-manual-insert-form.png" alt="Table Editor insert form for Dark Fantasy Choco Fills" width="49%" />
  <img src="docs/screenshots/a7-manual-insert-row.png" alt="Dark Fantasy row 55 after insert, 51 records" width="49%" />
</p>

**Query results** from [`database/queries.sql`](database/queries.sql), run one by one in the SQL Editor:

| # | Question | Result | Evidence |
| --- | --- | --- | --- |
| 1a | All categories | 8 rows | [screenshot](docs/screenshots/a7-q1a-categories.png) |
| 1b | All products | 51 rows | [screenshot](docs/screenshots/a7-q1b-products.png) |
| 2 | Products in Stationery (ID looked up by name) | 7 rows | [screenshot](docs/screenshots/a7-q2-stationery.png) |
| 3 | `ILIKE '%choco%'` | 3 rows: Dairy Milk Chocolate, Dark Fantasy Choco Fills, Hide & Seek Choco Chip | [screenshot](docs/screenshots/a7-q3-choco-search.png) |
| 4a | Under ₹100, cheapest first | 29 rows, from Glucose Biscuits ₹5 | [screenshot](docs/screenshots/a7-q4a-under-100.png) |
| 4b | All products by ascending price | 51 rows, ₹5 to ₹1299 | [screenshot](docs/screenshots/a7-q4b-sorted-by-price.png) |
| 5 | `JOIN` products to category names | 51 rows with a category column | [screenshot](docs/screenshots/a7-q5-join-category.png) |
| 6 | `LEFT JOIN` + `GROUP BY` count per category | Snacks 11, Stationery 7, four aisles with 6, Laundry 5, Personal Care 4 | [screenshot](docs/screenshots/a7-q6-count-per-category.png) |
| 7a | Targeted `UPDATE ... WHERE` name and category | exactly 1 row changed (id 26, Steel Scissors) | [screenshot](docs/screenshots/a7-q7a-update-image.png) |
| 7b | Verify the update | Steel Scissors has the real photo; no placeholder rows remain | [screenshot](docs/screenshots/a7-q7b-verify-update.png) |

<p>
  <img src="docs/screenshots/a7-q6-count-per-category.png" alt="Count per category query result" width="49%" />
  <img src="docs/screenshots/a7-q7a-update-image.png" alt="Targeted update returns exactly one row" width="49%" />
</p>

The `LEFT JOIN` in query 6 keeps a category in the list with a count of 0 even if it has no products yet. A plain `JOIN` would drop it.

### Assignment 8: Read-only Data API

Anyone with the app can read the catalogue, but nobody outside the database can create, change or delete it.

**Which key goes where**

- The app only ever gets the **project URL** and the **publishable key**. They are public by design, because every phone that installs the app carries them.
- The **database password** and the **secret / service-role key** bypass grants and row policies. Anything shipped in a client can be extracted, so they never go in the app, in `.env.example`, in Postman exports or in screenshots.

**Three layers, three different questions**

| Layer | Question it answers | CampusStore setting |
| --- | --- | --- |
| Table exposure | Can the API reach this table at all? | `public` schema is exposed by the Data API |
| Privileges (`GRANT`) | Which operations may this role attempt? | `anon` and `authenticated`: `SELECT` only; insert, update and delete revoked |
| Row policies (RLS) | Which rows may an allowed operation touch? | all categories; products only where `is_available` is true |

A guest write fails at the privilege layer with `42501 permission denied`, before any row policy runs. Exposure alone gives nothing away.

Files: [`database/security.sql`](database/security.sql) sets the grants and policies (safe to re-run, no duplicate policies). [`database/tests/a8-verify.sql`](database/tests/a8-verify.sql) checks everything in one run. [`database/postman/campusstore-a8.postman_collection.json`](database/postman/campusstore-a8.postman_collection.json) holds the requests with automatic tests; its URL and key variables are blank.

**Database checks:** all 13 pass, including the availability demo. Steel Scissors is hidden, the public role sees 50 rows, and then the product is restored to 51.

<img src="docs/screenshots/a8-verify-results.png" alt="A8 verify script, 13 PASS rows" width="720" />

**API checks** with only the publishable key ([full results](database/tests/a8-api-results.md)):

```text
GET    /category                         200  8 rows
GET    /products                         200  51 rows
GET    /products?category_id=eq.6       200  7 rows (Stationery)
GET    /products?price=lt.100&order=price.asc   200  29 rows, cheapest first
PATCH  /products?id=eq.26  {"price":75}  401  42501 permission denied
GET    /products?id=eq.26                200  Steel Scissors still 75.00
POST   /products                         401  42501 permission denied
DELETE /category?id=eq.6                 401  42501 permission denied
```

### Assignment 9: Live categories on Home

Home now loads its categories from Supabase instead of a bundled array. The campus admin can rename a category or change its photo in the database, and the app shows it the next time Home mounts, with no code change or rebuild.

- **SDK client:** [`utils/supabase.ts`](utils/supabase.ts) builds the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (the publishable key only). If either is missing it exports `null` plus a readable message instead of crashing.
- **Environment:** the real values live in `.env`, which git ignores. [`.env.example`](.env.example) has the same names with empty values.
- **Typed model:** `Category` moved to [`src/types/category.ts`](src/types/category.ts). Database IDs are numbers, so they are converted with `String(item.id)` to match Expo Router's string params.
- **Fetching:** `useEffect` runs once per mount and asks only for `select('id,name,image')`, ordered by `id`. An `active` flag ignores a response that arrives after Home unmounts.
- **States:** a spinner while loading, an error card with the reason (and Try again), a "No categories yet" card for an empty table, and the usual `CategoryCard` grid when data arrives. There is no silent fallback to local data.
- **Kept as before:** search with the clear button and preview, tabs, theme toggle, and navigation to `/category/[id]`.

<p>
  <img src="docs/screenshots/a9-home-live.png" alt="Home with live categories from Supabase" width="32%" />
  <img src="docs/screenshots/a9-home-loading.png" alt="Loading categories" width="32%" />
  <img src="docs/screenshots/a9-home-error.png" alt="Request error card" width="32%" />
</p>
<p>
  <img src="docs/screenshots/a9-home-offline.png" alt="Network error card" width="32%" />
  <img src="docs/screenshots/a9-home-empty.png" alt="Empty catalogue card" width="32%" />
  <img src="docs/screenshots/a9-home-noconfig.png" alt="Missing configuration message" width="32%" />
</p>

**How each state was tested**

| Case | How | Result |
| --- | --- | --- |
| Live data | Normal run against my Supabase project | 8 cards; one request: `GET /rest/v1/category?select=id,name,image&order=id.asc` |
| Loading | Category request held back for 20 s | spinner and "Loading categories" |
| Request error | Category request answered with `401 permission denied` | error card shows the database message |
| Network error | Category request blocked | the SDK retries 3 times, then "Cannot reach CampusStore right now" |
| Empty catalogue | Category request answered with `[]` (controlled response, database untouched) | "No categories yet" |
| Missing config | Web build with both env values blank | readable setup message, no crash, no retry button |
| Database edit | Renamed Hostel Room to Hostel Room Essentials in the SQL Editor, reloaded Home, then renamed it back | Home showed the new name with no code change ([screenshot](docs/screenshots/a9-home-renamed.png)) |
| Navigation | Tapping live cards | `/category/4` (11 products), `/category/6` (7), `/category/11` (5); `/category/999` still shows "Category not found" |

At this milestone the category screen still read the local A5 arrays, which used the seeded IDs (`'4'` to `'11'`). A10 below replaces them.

### Assignment 10: Live products on category pages

The category screen now loads its aisle from Supabase, and every bundled copy of the catalogue is gone. Change a price, photo or product in the database and the app shows it on the next visit.

- **Typed model:** [`src/types/product.ts`](src/types/product.ts) defines `Product = { id, name, image, category_id, quantity, price }`, matching the column names. `categoryId` is renamed to `category_id` everywhere.
- **Two queries at once:** [`src/app/category/[id].tsx`](src/app/category/%5Bid%5D.tsx) runs `Promise.all` with
  - `from('category').select('id,name,image').eq('id', id).maybeSingle()`, which gives one object or `null` (no error for a missing row), and
  - `from('products').select('id,name,image,category_id,quantity,price').eq('category_id', id)`.
- **Normalised rows:** [`src/utils/rows.ts`](src/utils/rows.ts) turns database IDs into strings and `price` into a number before anything renders.
- **Refetch and stale guard:** the effect depends on `id`. Each result is stored with the `id` it belongs to, so the previous aisle never flashes while the next one loads, and an `active` flag drops a response that arrives after the screen changed.
- **Four separate states:** loading spinner, request error (with Try again), "Category not found" (no row, or an ID that is not a number, which sends no request at all), and "No products yet" for a real aisle with zero rows. A missing `.env` shows the readable setup message instead of crashing.
- **Grid:** a two column `FlatList` of the same `ProductCard`, keyed by `product-<id>`, with the aisle title, the real product count and `ListEmptyComponent`. When the count is odd, one layout-only `{ key: 'empty-column', product: null }` cell fills the last row so the final card keeps its half width. No fake product is added.
- **No local fallbacks:** `src/data/categories.ts`, `src/data/products.ts`, `src/data/catalog.ts` and `db.json` are deleted. The trending strip, search and product sheet now read the same Supabase catalogue through `src/hooks/use-catalog.ts`, and the strip shows "Live from Supabase", a loading line or the error, never saved data. ADD is still an alert.

<p>
  <img src="docs/screenshots/a10-aisle.png" alt="Laundry and Cleaning aisle with live products" width="24%" />
  <img src="docs/screenshots/a10-odd-count.png" alt="Odd last product keeps its half width" width="24%" />
  <img src="docs/screenshots/a10-loading.png" alt="Loading aisle" width="24%" />
  <img src="docs/screenshots/a10-empty.png" alt="Real aisle with no products" width="24%" />
</p>
<p>
  <img src="docs/screenshots/a10-error.png" alt="Request error with Try again" width="24%" />
  <img src="docs/screenshots/a10-not-found.png" alt="Category not found for ID 999" width="24%" />
  <img src="docs/screenshots/a10-trending.png" alt="Trending strip live from Supabase" width="24%" />
</p>

**How each state was tested**

| Case | How | Result |
| --- | --- | --- |
| Live aisles | `/category/4`, `/6`, `/11`, `/5` | 11, 7, 5 and 6 products, matching the database counts |
| Parallel requests | Network log while opening `/category/11` | category and products requests start in the same millisecond |
| Odd counts | 11, 7 and 5 product aisles | every card measured 147 px wide, including the last one |
| Loading | Products request held back | spinner and "Loading aisle" |
| Request error | Products request answered with `500` | error card with the message; Try again reloads the 5 products |
| Network error | Products request blocked | "Cannot reach CampusStore right now" |
| Not found | `/category/999` and `/category/abc` | "Category not found" with Back to Home |
| Empty aisle | Products request answered with `[]` (database untouched) | "0 products in this aisle" and "No products yet" |
| ADD | Tap ADD on Lizol | alert "Lizol Floor Cleaner, ₹199 · 750 ml, Cart is coming soon." |
| Home extras | Home and search after deleting `db.json` | 10 live trending cards; "chips" finds 2 results |

**Extra: browsing details in Supabase.** The trending strip, search tags and product sheet text used to come from `db.json`. [`database/extras.sql`](database/extras.sql) adds `label`, `description`, `tags` and `trending` columns to `products` and fills them for all 51 rows (10 trending), so they could move into the database too. It is safe to re-run, and the A8 read-only policies already cover the new columns.

## TypeScript models

```ts
// src/types/category.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/types/product.ts
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // matches Category.id
  quantity: string;
  price: number; // ₹ is added only in the UI
};

// extra columns from database/extras.sql, for trending, search and the product sheet
export type ProductDetails = Product & {
  label: string;
  description: string;
  tags: string[];
  trending: boolean;
};
```

## Test scenarios

| # | Scenario | Expected result |
| --- | --- | --- |
| 1 | Open the app | Home shows the header, location, search, hero card, trending strip and 8 category cards |
| 2 | Type "  maggi  " in search | Clear button appears, preview reads "Searching for “maggi”", results list the noodles |
| 3 | Type only spaces | Clear button shows, no preview |
| 4 | Tap the clear button | Search empties and the preview disappears |
| 5 | Tap each category card | `/category/[id]` opens with that name in the header and only that category's products |
| 6 | Open Laundry & Cleaning | 5 products in two columns, the 5th card keeps half width |
| 7 | Tap ADD on any product | Alert names that product, its price and pack size, and says the cart is coming soon |
| 8 | Open `/category/test-empty` with the temporary test category | "No products yet" view |
| 9 | Open `/category/999` | "Category not found" view, Back to Home returns to Home |
| 10 | Use the back arrow and the tabs | Back returns Home, and Home, Explore and Cart tabs all work |

### Extra: debounced product search

Built on top of the A2 search box, after the `assignment-2` tag.

- `src/hooks/use-debounced-value.ts` waits 300 ms after the last keystroke before searching (capped at 2 seconds), so typing stays instant and the search runs once per pause.
- `src/utils/search.ts` matches every typed word against the product name, brand, category and search tags, ignoring case. Name matches rank first, then brand, then tags, so "chai" lists Parle-G and Tata Tea before other drinks.
- `src/components/SearchResults.tsx` shows a "Searching…" line while waiting, the result count and rows with photo, brand, pack size and price, or a confused cat with suggestion chips when nothing matches.
- Tapping a result opens the same product sheet as the trending cards. Home now loads the catalog once with `src/hooks/use-catalog.ts` and shares it with the trending strip, search and sheet.
- The Home panel shows the top 4 matches and a **View all N results** button. It pushes `src/app/search.tsx` (`/search?q=chai`), a full page with its own debounced search box, a back button, the result count and a two column `FlatList` of reusable `ProductCard`s. Cards open the product sheet, ADD shows a product specific "cart is coming soon" alert, and an odd last card keeps its half width.
- To push pages on top of the tabs, the root `src/app/_layout.tsx` is now a `Stack`, and Home, Explore and Cart live in `src/app/(tabs)/` with `(tabs)/_layout.tsx` rendering the tab bar.

## Catalog data

Everything comes from the Supabase project: 8 categories and 51 products (Late Night Snacks, Drinks & Chai, Stationery, Study Gear, Bottles & Mugs, Hostel Room, Personal Care and Laundry & Cleaning). Each product has a name, brand or category label, pack size, ₹ price, photo, description, search `tags` and a `trending` flag. The 10 trending products appear in the swipeable strip on Home, and tapping one opens a product sheet with an ADD placeholder. The app only reads through the publishable key; the tables, seed data and policies are in [`database/`](database). There is no bundled copy, so if Supabase cannot be reached each screen says so instead of showing old data.

## Design

Sticker style UI built on four colors, with a light and a dark theme. The app follows the phone's appearance setting, and the sun or moon button in the Home header switches between them. Both palettes live in `src/constants/palette.ts`, and `src/theme/AppTheme.tsx` shares the current theme with every screen.

Cat stickers bring the personality: a confused cat next to the headline, a cat pointing at its watch on the "Late for class?" card, a snacking cat on Fresh Drops, and a cat with an empty wallet on the Cart tab, which shows a "Coming soon" page until the real cart is built.

| | Color | Used for |
| :---: | --- | --- |
| ![#C575F8](https://img.shields.io/badge/%20-C575F8?style=for-the-badge) | `#C575F8` purple | Accents, stickers, promo banner |
| ![#D8FF54](https://img.shields.io/badge/%20-D8FF54?style=for-the-badge) | `#D8FF54` lime | Hero card, highlights, active tab |
| ![#181818](https://img.shields.io/badge/%20-181818?style=for-the-badge) | `#181818` ink | Background, text on light surfaces |
| ![#FFFFFF](https://img.shields.io/badge/%20-FFFFFF?style=for-the-badge) | `#FFFFFF` white | Headlines, search bar, info tiles |

The palette lives in `src/constants/palette.ts`.

## Architecture

```mermaid
flowchart LR
    subgraph App["Expo app (phone or web)"]
        H["Home<br/>src/app/(tabs)/index.tsx"]
        C["Category<br/>src/app/category/[id].tsx"]
        U["useCatalog<br/>trending, search, sheet"]
        S["utils/supabase.ts<br/>createClient(URL, publishable key)"]
    end
    subgraph Supa["Supabase project"]
        API["Data API<br/>/rest/v1"]
        G["Grants<br/>SELECT only for anon"]
        R["RLS policies<br/>categories: all rows<br/>products: is_available"]
        DB[("PostgreSQL<br/>category 1 to many products")]
    end
    H --> S
    C --> S
    U --> S
    S -- "HTTPS + apikey header" --> API --> G --> R --> DB
```

- **Screens own their data.** Home asks for categories, the category screen asks for one category plus its products, and `useCatalog` loads the full product list for trending, search and the product sheet. Each shows its own loading, error and empty state.
- **One client.** `utils/supabase.ts` is the only place the URL and key are read. If either is missing it exports `null` and a setup message, and every screen shows that message.
- **Security lives in the database.** The app holds only the publishable key. Grants decide which operations a guest may run (reads only), and row policies decide which rows they see. Writes are refused with `42501` no matter what the app sends. Details in [Assignment 8](#assignment-8-read-only-data-api).
- **Types match columns.** `Category` and `Product` in `src/types/` use the database column names. `src/utils/rows.ts` converts numeric IDs to strings for Expo Router and `price` to a number.

## Run it

**1. Set up the database (once)**

1. Create a free project at [supabase.com](https://supabase.com).
2. In the project's **SQL Editor**, run these files from [`database/`](database) in order:

| Order | File | What it does |
| --- | --- | --- |
| 1 | `schema.sql` | `category` and `products` tables, keys, constraints, RLS on |
| 2 | `seed.sql` | 8 categories and 50 products (safe to re-run) |
| 3 | `security.sql` | read-only grants and the two RLS policies |
| 4 | `extras.sql` | label, description, tags and trending for the Home extras |

`queries.sql` and the files in `database/tests/` are optional checks; `tests/a8-verify.sql` prints a PASS table for the security setup.

**2. Add the environment values**

```bash
cp .env.example .env
```

Fill in the two values from **Project Settings > API Keys** (Project URL and the **publishable** key):

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```

Never use the secret or service-role key here: anything with `EXPO_PUBLIC_` is bundled into the app and can be read by anyone. `.env` is ignored by git.

**3. Start the app**

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android, `i` for iOS, `w` for web. After changing `.env`, restart with `npx expo start --clear` so the new values are bundled.

## Folder structure

```text
src/
  app/
    _layout.tsx        root layout, dark theme
    index.tsx          Home screen
    explore.tsx        Explore tab
    cart.tsx           Cart tab, coming soon page
  components/
    app-tabs.tsx       native tab bar
    app-tabs.web.tsx   web tab bar
    TrendingStrip.tsx  swipeable trending products
    ProductSheet.tsx   product details sheet
    CategoryCard.tsx   reusable category card
    SearchResults.tsx  debounced search results
    ProductCard.tsx    reusable product card with ADD
  hooks/
    use-catalog.ts     loads the Supabase catalogue for Home, search and the sheet
    use-debounced-value.ts
  types/
    category.ts        Category type shared by Home and cards
    product.ts         Product and ProductDetails types
    catalog.ts         Catalog type
  utils/
    notify.ts          alert helper for phone and web
    rows.ts            database row to app type, friendly errors
    search.ts          product search and ranking
  constants/
    palette.ts         brand colors, light and dark themes
  theme/
    AppTheme.tsx       theme provider and toggle
assets/images/stickers/  cat stickers
docs/
  screenshots/
utils/
  supabase.ts          Supabase client from EXPO_PUBLIC env values
database/
  schema.sql           Supabase tables, keys, constraints, RLS
  seed.sql             8 categories and 50 products, safe to re-run
  queries.sql          A7 SQL exercises
  security.sql         read-only grants and RLS policies
  extras.sql           label, description, tags, trending columns
  postman/             A8 request collection
  tests/               controlled constraint tests
.env.example           blank Supabase settings (real .env is not committed)
```

## Roadmap

- [x] **A1** Static Home shell
- [x] **A2** Controlled search and reusable category grid
- [x] **A3** Stack, tabs and dynamic category screen
- [x] **A4** Typed products, category filtering and product card
- [x] **A5** FlatList catalog with empty and invalid states
- [x] **A6** Supabase schema with constraints and RLS
- [x] **A7** Seed data and SQL queries
- [x] **A8** Read-only Data API, tested in Postman
- [x] **A9** Live categories on Home
- [x] **A10** Live products on category pages

## Image credits

- Packet photos of branded snacks and drinks come from [Open Food Facts](https://world.openfoodfacts.org), licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- Stationery, study gear, bottle and room photos come from [Unsplash](https://unsplash.com) under the Unsplash License.
- Cat stickers are popular meme images, cut out and given a sticker border for this project.
- Product names and brands belong to their owners. This is a student project with sample prices.
