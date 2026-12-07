<div align="center">

# CampusStore

**Everything you need between lectures, one tap away.**

A campus essentials browsing app for students at Uniworld 1 & 2, Electronic City, Bengaluru.

![Expo](https://img.shields.io/badge/Expo-58-181818?style=for-the-badge&logo=expo&logoColor=D8FF54)
![React Native](https://img.shields.io/badge/React%20Native-0.88-181818?style=for-the-badge&logo=react&logoColor=C575F8)
![TypeScript](https://img.shields.io/badge/TypeScript-6-181818?style=for-the-badge&logo=typescript&logoColor=D8FF54)
![Milestone](https://img.shields.io/badge/Milestone-1%20of%205-C575F8?style=for-the-badge)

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
| Category data | `src/data/categories.ts` exports the `Category` type `{ id, name, image }` and 6 campus categories |
| Reusable card | `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`, and renders an image, the name and an accessible `Pressable` |
| Data driven grid | Home renders `categories.map(...)` with `key={category.id}` in a 2 column grid built with `flexWrap` |
| Tap feedback | Tapping a card shows an alert with that category's name (`Alert.alert` on phones, `window.alert` on web) |

### Extra: debounced product search

Built on top of the A2 search box, after the `assignment-2` tag.

- `src/hooks/use-debounced-value.ts` waits 300 ms after the last keystroke before searching (capped at 2 seconds), so typing stays instant and the search runs once per pause.
- `src/data/search.ts` matches every typed word against the product name, brand, category and search tags, ignoring case. Name matches rank first, then brand, then tags, so "chai" lists Parle-G and Tata Tea before other drinks.
- `src/components/SearchResults.tsx` shows a "Searching…" line while waiting, the result count and rows with photo, brand, pack size and price, or a confused cat with suggestion chips when nothing matches.
- Tapping a result opens the same product sheet as the trending cards. Home now loads the catalog once with `src/hooks/use-catalog.ts` and shares it with the trending strip, search and sheet.
- The Home panel shows the top 4 matches and a **View all N results** button. It pushes `src/app/search.tsx` (`/search?q=chai`), a full page with its own debounced search box, a back button, the result count and a two column `FlatList` of reusable `ProductCard`s. Cards open the product sheet, ADD shows a product specific "cart is coming soon" alert, and an odd last card keeps its half width.
- To push pages on top of the tabs, the root `src/app/_layout.tsx` is now a `Stack`, and Home, Explore and Cart live in `src/app/(tabs)/` with `(tabs)/_layout.tsx` rendering the tab bar.

## Catalog data

The app loads its catalog from [`db.json`](db.json), served straight from this repo:

```text
https://raw.githubusercontent.com/Manasvi-247/campusstore-mobile/main/db.json
```

It holds 6 categories and 42 products: Late Night Snacks, Drinks & Chai, Stationery, Study Gear, Bottles & Mugs and Hostel Room. Each product has a name, brand or category label, pack size, ₹ price, photo, description, search `tags` and a `trending` flag. The 10 trending products appear in the swipeable strip on Home, and tapping one opens a product sheet with an ADD placeholder. Edit `db.json` and push, and the app picks up the change within about 5 minutes. If the request fails, the app falls back to the copy of `db.json` bundled with the app, and the header shows "Showing saved picks" instead of "Live from CampusStore API".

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

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android, `i` for iOS, `w` for web.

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
  data/
    categories.ts      Category type and campus categories
    catalog.ts         Product type, catalog API URL
    search.ts          product search and ranking
  hooks/
    use-catalog.ts     loads the catalog API with fallback
    use-debounced-value.ts
  utils/
    notify.ts          alert helper for phone and web
  constants/
    palette.ts         brand colors, light and dark themes
  theme/
    AppTheme.tsx       theme provider and toggle
assets/images/stickers/  cat stickers
docs/
  screenshots/
db.json                categories and products
```

## Roadmap

- [x] **A1** Static Home shell
- [x] **A2** Controlled search and reusable category grid
- [ ] **A3** Stack, tabs and dynamic category screen
- [ ] **A4** Typed products, category filtering and product card
- [ ] **A5** FlatList catalog with empty and invalid states

## Image credits

- Packet photos of branded snacks and drinks come from [Open Food Facts](https://world.openfoodfacts.org), licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- Stationery, study gear, bottle and room photos come from [Unsplash](https://unsplash.com) under the Unsplash License.
- Cat stickers are popular meme images, cut out and given a sticker border for this project.
- Product names and brands belong to their owners. This is a student project with sample prices.
