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

| Home: header, search and hero card | Home: Shop by Category |
| :---: | :---: |
| <img src="docs/screenshots/home-top.jpg" width="280" alt="CampusStore home screen top" /> | <img src="docs/screenshots/home-bottom.jpg" width="280" alt="CampusStore home screen scrolled to Shop by Category" /> |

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

## Design

Dark, sticker style UI built on four colors.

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
  components/
    app-tabs.tsx       native tab bar
    app-tabs.web.tsx   web tab bar
  constants/
    palette.ts         brand colors
docs/
  screenshots/
```

## Roadmap

- [x] **A1** Static Home shell
- [ ] **A2** Controlled search and reusable category grid
- [ ] **A3** Stack, tabs and dynamic category screen
- [ ] **A4** Typed products, category filtering and product card
- [ ] **A5** FlatList catalog with empty and invalid states
