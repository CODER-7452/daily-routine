# Daily Routine


![Daily Routine preview](preview.svg)

**Created by Dirghayu**

> BECOME UNRECOGNIZABLE TO YOUR OLD SELF

A colourful, strict daily-discipline and money tracker for Windows, built with Electron. It keeps your routine honest: only today can be edited, past days stay locked forever.

## Features

- **Daily routine** with weighted task points and a diamond progress indicator
- **Big flip clock** (hour / minute / second) with AM/PM
- **Strict lock system** — past and future days are read-only, no cheating
- **Money tracker** — itemised earned/spent entries with categories, daily and monthly charts, monthly goal
- **Level system**, streaks, per-task streaks, weekly report and night review
- **Motivation popups** and an urge-beating button
- **Aaj ka Mission** — one big goal for the day
- Export / import backup, monthly reset that preserves discipline history

## Run it

```bash
npm install
npm start
```

Build a Windows app:

```bash
npx electron-builder --win --dir
```

## Tech

Electron, vanilla HTML/CSS/JavaScript, localStorage. No account, no server — your data stays on your PC.

## License

MIT — see [LICENSE](LICENSE).
