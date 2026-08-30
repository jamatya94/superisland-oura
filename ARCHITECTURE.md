# SuperIsland Oura Architecture

## Goal

Build a SuperIsland extension for macOS that displays Oura health and activity data, including:

- Daily readiness
- Sleep and activity summaries
- Heart rate
- Workouts
- SpO2

## Runtime

SuperIsland extensions run in an isolated JavaScriptCore environment.

They are not standard Node.js applications.

The extension API currently provides:

- `SuperIsland.http.fetch()` for network access
- `SuperIsland.openURL()` for opening external URLs
- `SuperIsland.store` for persistent extension-scoped storage
- `SuperIsland.settings` for extension settings
- timers and lifecycle callbacks
- declarative `View.*` UI components

## Authentication

Oura API access requires OAuth 2.0.

The application must support:

- OAuth authorization
- callback handling
- access token exchange
- refresh token rotation
- scope verification
- revocation/error handling

## Security Boundary

Client secrets and OAuth tokens must never be committed to Git.

OAuth refresh tokens should not be persisted in ordinary extension storage unless that storage is confirmed to provide appropriate protection.

The current SuperIsland extension API does not document a secure Keychain-backed storage API.

## Open Architecture Question

Determine whether authentication should be:

1. implemented entirely inside the SuperIsland extension,
2. delegated to a local/native authentication component, or
3. supported by a new native secure-storage capability contributed upstream to SuperIsland.

## Development Strategy

1. Validate the SuperIsland extension runtime.
2. Validate network access.
3. Establish the OAuth architecture.
4. Implement Oura authentication.
5. Implement the Oura API client.
6. Add caching and refresh behavior.
7. Build compact and expanded SuperIsland views.