# SafeChild AI — Expo Guardian App

Production-structured React Native application for the academic project **AI-Enhanced Screenless Smart Child Safety Wearable for Bangladesh Using Multimodal Sensor Fusion and Real-Time Safety Status Prediction**.

## Requirements

- Node.js 22.13 or newer (Expo SDK 57)
- Android Studio or a physical Android device
- Xcode for local iOS simulator builds
- The separately deployed SafeChild AI Next.js backend

## Start

```bash
cp .env.example .env
npm install
npx expo install --fix
npm run typecheck
npx expo start
```

For easiest first launch, leave `EXPO_PUBLIC_ENABLE_MOCK_MODE=true`. To use the real backend, set it to `false` and set `EXPO_PUBLIC_API_BASE_URL` to a URL reachable from the phone. `localhost` on your computer is not the phone; use your computer's LAN IP or a deployed HTTPS backend.

## Development build

Notifications, maps, and other native capabilities are best tested with an Expo development build:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --profile development --platform android
```

## Architecture

- `app/`: Expo Router routes
- `src/services/api`: typed REST client modules and token refresh queue
- `src/stores`: Zustand client-only state
- `src/hooks`: TanStack Query ownership of server state
- `src/services/token-storage.ts`: SecureStore refresh token persistence
- `src/providers/network-provider.tsx`: connectivity awareness
- `src/demo`: explicit academic demo data; never silently used in production
- `src/utils/notification-routing.ts`: allowlisted push deep-link mapping

## Backend alignment

The app consumes `/api/v1` endpoints from the supplied contract. Avatar file upload, combined cross-child timeline pagination, QR pairing, polygon geofence editing, and provider-specific notification delivery need matching backend support before they can be honestly enabled as production integrations.

## Security notes

- Refresh tokens are stored only in Expo SecureStore.
- Access tokens stay in memory.
- A single refresh request queues concurrent 401 retries.
- Query data is not copied into Zustand.
- Exact child coordinates and tokens are not logged.
- Deep links from notifications are allowlisted.
- HTTPS is mandatory in production.

## Medical disclaimer

Health readings and AI status are safety-monitoring aids and are not medical diagnoses.

## Production checklist

1. Disable mock mode.
2. Replace placeholder icons and splash assets.
3. Configure a real EAS project ID.
4. Configure Android/iOS map keys.
5. Use HTTPS backend and strict CORS.
6. Validate Expo push registration on physical devices.
7. Add reviewed privacy policy and terms.
8. Run accessibility, small-screen, offline, and emergency-flow tests.
9. Run `npm run typecheck`, `npm run lint`, and `npm test`.
