# Mecenate Feed Test App

React Native + Expo test assignment for Mecenate. The app implements a single feed screen with cursor pagination, pull-to-refresh, paid-post placeholders, and retry handling for API failures.

## Stack

- Expo (managed workflow)
- React Native + TypeScript
- React Query for server state
- MobX for persisted session state
- AsyncStorage for UUID token persistence

## How to run

1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npm start
```

3. Open the project in:

- Expo Go on iOS
- Expo Go on Android
- or an emulator via `npm run ios` / `npm run android`

## Scripts

- `npm start`
- `npm run ios`
- `npm run android`
- `npm run web`
- `npm run typecheck`

## API

- Base URL: `https://k8s.mectest.ru/test-app`
- Feed endpoint: `GET /posts`

The app generates a valid UUID on first launch, stores it in AsyncStorage, and sends it as:

```http
Authorization: Bearer <uuid>
```

That UUID is reused on later launches.

## Assignment Coverage

- Feed list with avatar, author name, text preview, cover image, likes, comments
- Cursor pagination on scroll
- Pull-to-refresh
- Paid post placeholder when `tier === "paid"` or body is empty
- Initial error screen with the exact message `Не удалось загрузить публикации` and retry
- Tokenized, reusable UI primitives

## Notes

- No extra navigation or detail screens are included because they were outside the assignment scope.
- No environment variables are required for this implementation.
