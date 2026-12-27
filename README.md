# تذكرة (Tadhkira)

A small macOS menu bar app that shows a random reminder every few minutes: a verse of the Quran, a hadith or a dua, on a small card over the desktop. The card goes away by itself, or when you click it.

This is a modified version of [BreakTimer](https://github.com/tom-james-watson/breaktimer-app) by Tom Watson. All credit for the original app goes to its authors.

## What it does

- Shows a card every 20 minutes by default. You choose the interval and how long the card stays.
- Picks the text at random, and repeats nothing until every text was shown.
- Cream or green card with black text, or any colours you choose.
- Can be limited to chosen days and hours, and paused from the menu bar.
- Never updates itself and needs no internet connection.

## The texts

All texts are in one file, [`resources/texts/texts.json`](resources/texts/texts.json). Each has three fields:

- `text`: the text. `\n` starts a new line.
- `source`: the surah and ayah, or the hadith book and number.
- `type`: `quran`, `hadith` or `dua`.

In the app, Settings → النصوص → "افتح ملف النصوص للتعديل" makes your own copy of this file and opens it. Changes appear on the next card, with no rebuild. If the file has a mistake, the app uses the built-in texts and says so in the same place.

Quran text: [Tanzil Project](https://tanzil.net), Tanzil Quran Text (Simple, Version 1.1), Copyright (C) 2007-2026 Tanzil Project, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The words are verbatim; some cards show part of an ayah. Do not change them.

Hadith text: [Open-Hadith-Data](https://github.com/mhashim6/Open-Hadith-Data) and [hadith-api](https://github.com/fawazahmed0/hadith-api).

## Build

Needs Node 22.13 or later, and Xcode for the icon.

```bash
npm ci
npm run package
```

The app is written to `release/mac-arm64/Tadhkira.app`. It is signed only for the Mac that built it. Only macOS on Apple silicon was tested.

## Changes from BreakTimer

Changed in December 2026 by Mohammed Saad, starting from BreakTimer 2.1.0 (commit `2d67243`):

- The break window became a reminder card, with a text collection and a random pick.
- Removed snooze, skip, backdrop, sounds, plain notifications, idle detection and automatic updates.
- Arabic, right-to-left interface; new fonts, colours, name, app id and icon.

## Licence

GPL-3.0-or-later, the same as BreakTimer. See [LICENSE.md](LICENSE.md). There is no warranty.

Fonts, both under the SIL Open Font License (texts in `app/renderer/public/fonts`): [Rakkas](https://fonts.google.com/specimen/Rakkas) by Zeynep Akay, and IBM Plex Sans Arabic by IBM.
