# Development

- `npm ci`: install. `npm run dev`: run with hot reload.
- `npm run typecheck`, `npm run lint`, `npm test`, `npm run format-check`: checks.
- `npm run package`: build `release/mac-arm64/Tadhkira.app`.

The code still says "break" for one card, to stay close to BreakTimer.

- `app/main/lib/breaks.ts`: the timer.
- `app/main/lib/pick.ts` and `texts.ts`: reading the texts and the random pick.
- `app/main/lib/windows.ts`: the card and settings windows.
- `app/renderer/components/reminder-card.tsx`: how the card looks.
- `app/types/settings.ts`: defaults and colour presets.

To try the app without touching your settings, start it with `--user-data-dir=<folder>`.
