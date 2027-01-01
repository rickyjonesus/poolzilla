# Poolzilla

Source of truth for coding agents. `CLAUDE.md` only imports this file; edit this one.

Poolzilla is for pool (billiards) players: players, games, tables, locations and tournaments.

## Layout

| Path | What it is |
|---|---|
| `clients/iOS` | SwiftUI + SwiftData app, named "Rackify" |
| `clients/angular` | Angular web client (pnpm) |
| `server/nestjs` | NestJS + MongoDB API (pnpm) |
| `authentication`, `database`, `observability`, `orchestration` | Compose files and service config |
| `postman` | API collection |

## iOS

Run from `clients/iOS`. The deployment target is iOS 26.0, so use Xcode 26 or later.

Build and run every test:

```bash
xcodebuild test -project Rackify.xcodeproj -scheme Rackify \
  -destination 'platform=iOS Simulator,name=iPhone 17,OS=latest' \
  -derivedDataPath build/DerivedData CODE_SIGNING_ALLOWED=NO
```

Unit tests only: add `-only-testing:RackifyTests`.

- The project uses synchronized folders: a Swift file added under `Rackify/`, `RackifyTests/` or `RackifyUITests/` joins that target automatically. Don't edit `project.pbxproj` to add files.
- `Info.plist` is deliberately excluded from the Rackify target's folder membership. Removing that exception breaks the build with "Multiple commands produce ... Info.plist".
- Tests run serially in the shared scheme. Parallel simulator clones failed to launch the app ("Busy").
- `RackifyTests` uses Swift Testing (`@Test`, `#expect`) with in-memory SwiftData containers. `RackifyUITests` uses XCTest.
- UI tests use the app's on-disk store, so data survives between runs. Use unique names.
- CI runs the same tests: `.github/workflows/ios.yml`.

Current state: the app lists, adds and deletes users, stored on the device only. It has no networking or login, and `GameResultView` is a placeholder.

## Server

Run from `server/nestjs`: `pnpm install`, `pnpm run start`, `pnpm run test`. It listens on port 3000 and expects MongoDB at `localhost:27017`.

- Each feature has `application`, `domain`, `infrastructure` and `presenters/http` folders.
- Endpoints have no authentication.
- `TableModule` and `TournamentModule` are not imported in `app.module.ts`.
- Request bodies are validated with unknown fields rejected, so clients must send only declared fields.

## Web

Run from `clients/angular`: `pnpm install`, `pnpm run start`, `pnpm run test`.

- Player and game lists are mock data in `src/app/services`. The `Player` and `Game` models there do not match the API. Take API shapes from the server code.

## Undecided: ask, don't assume

- Auth provider: the web client uses Auth0, but the repo also has Kratos and Hydra config.
- Product name: Rackify or Poolzilla.

## Working rules

- Before calling a change done, run the tests for the part you changed.
- A behavior change or bug fix needs a test that fails without it.
- This repository is public. Never commit secrets, tokens or `.env` files.
- Update this file when a command or fact in it changes.
