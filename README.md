# CampusStore

A mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. Built with Expo, React Native and TypeScript.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android, `i` for iOS, `w` for web.

## Design

Dark, sticker style UI with a four color palette.

| Role | Color |
| --- | --- |
| Accent | `#C575F8` purple |
| Highlight | `#D8FF54` lime |
| Background | `#181818` ink |
| Surface | `#FFFFFF` white |

Colors live in `src/constants/palette.ts`.

## Milestones

### Assignment 1: Static Home shell

- Header with app name, tagline and avatar in a `flexDirection: 'row'` bar
- Campus location row with an opening hours pill
- Uncontrolled search `TextInput` with a descriptive placeholder
- `ScrollView` containing the hero card, store info tiles and the "Shop by Category" section with intro text
- All styles in `StyleSheet.create`; all text wrapped in `Text`
- `SafeAreaView` from `react-native-safe-area-context` for notch and status bar spacing

Files changed: `src/app/index.tsx`, `src/constants/palette.ts`, `src/components/app-tabs.tsx`, `src/app/_layout.tsx`, `app.json`.

## Folder structure

```text
src/
  app/
    _layout.tsx
    index.tsx
    explore.tsx
  components/
    app-tabs.tsx
  constants/
    palette.ts
```

## Screenshots

_Add two screenshots of the Home screen here._
