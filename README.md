<p align="center">
  <img src="docs/hero.png" width="100%" alt="Tadhkira: a quiet reminder of Allah, in the middle of a loud day. Three cards show parts of Quran 94:5, 2:286 and 13:28 in Arabic calligraphy.">
</p>

<p align="center">
  <a href="https://github.com/Muhammad-saad-2000/tadhkira/releases/latest/download/Tadhkira.dmg"><img src="docs/download.png" width="400" alt="Download for Mac. Free, for macOS 12 or later."></a>
</p>

<p align="center">
  <a href="#get-it"><b>How to install</b></a> ·
  <a href="#the-words"><b>The words</b></a> ·
  <a href="#make-it-yours"><b>Make it yours</b></a> ·
  <a href="#بالعربي"><b>بالعربي</b></a>
</p>

<p align="center">
  <img alt="macOS 12 or later" src="https://img.shields.io/badge/macOS-12_or_later-07332c?style=flat-square">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-16a085?style=flat-square">
  <a href="LICENSE.md"><img alt="Licence: GPL-3.0-or-later" src="https://img.shields.io/badge/licence-GPL--3.0--or--later-c9a86a?style=flat-square"></a>
</p>

> “Unquestionably, by the remembrance of Allah hearts are assured.”<br>Quran 13:28, Saheeh International

Your Mac interrupts you all day. **Let one of those interruptions be worth it.**

<p align="center">
  <img src="docs/loud-day.webp" width="100%" alt="A short story: someone works at a screen full of tilted windows, unread messages and unchecked tasks, while noisy waves run around them. A card with part of Quran 13:28 appears. The waves become one calm line, the windows straighten, the tasks get done.">
  <br><a href="https://github.com/Muhammad-saad-2000/tadhkira/raw/master/docs/tadhkira-story.mp4"><b>Get the video with sound</b></a> <sub>(mp4, 23 seconds, 5 MB. The recitation belongs to the film; the app itself is silent.)</sub>
</p>

Tadhkira (تذكرة, "a reminder") lives in your menu bar. Every now and then it brings one ayah, hadith or dua to the top of your screen in bold Arabic calligraphy. You read it, you breathe, and it leaves by itself. How often is up to you.

## See it work

<p align="center">
  <img src="docs/how-it-works.gif" width="100%" alt="A card appears at the top of the desktop while someone types, and a click closes it. In the settings, themes are tried one by one, new colours are chosen and saved, and the next card uses them.">
  <br><sub>The cards and settings are captured from the app; the desktop around them is drawn, and time is sped up.</sub>
</p>

1. **It appears.** A card slides in at the top of your screen, as often as you choose.
2. **You read it.** It stays for a few seconds. Click it to close it sooner.
3. **You go on.** The app waits quietly in the menu bar until the next one.

## Why you'll keep it on

- **It never breaks your flow.** The card doesn't take the keyboard, so you can keep typing. Click it and it's gone.
- **It stays fresh.** The pick is random, and nothing repeats until you have seen every text.
- **It knows when to be quiet.** Choose the days and hours, or pause it from the menu bar for half an hour, or for the rest of the day.
- **It asks nothing of you.** No account, no ads, no tracking, no updates. It works without internet.

## The words

Thirty short texts come with the app: 20 from the Quran, 8 hadith and 2 duas, all with full tashkeel.

**Every card shows its source.** The Quran text is copied from the [Tanzil Project](https://tanzil.net), never retyped. The hadith and duas are from Sahih al-Bukhari, Sahih Muslim, or the Sunan with al-Albani's grading of sahih.

<p align="center">
  <img src="docs/cards.png" width="100%" alt="Eight cards in the five built-in themes, with short texts from the Quran, Sahih Muslim and Sunan Abi Dawud, each with its source underneath.">
</p>

## Make it yours

**Five themes are ready:** cream, green, navy and gold, sand, and rose. Or choose your own two colours and save them as a theme; you can keep as many as you like.

**You set the pace.** Every ten minutes, every hour, only on workdays: choose how often a card comes, how long it stays, and on which days and hours.

<p align="center">
  <img src="docs/settings.png" width="100%" alt="The settings in Arabic: how often the card appears, how long it stays, open at login, and the card themes with a live preview and one saved theme.">
</p>

**Add the words you need to hear.** In the settings, open **النصوص** and press **افتح ملف النصوص للتعديل**. Your own copy of the list opens in TextEdit:

```json
{
  "text": "your text, with \n for a new line",
  "source": "where it is from",
  "type": "quran, hadith or dua"
}
```

Save, and the next card already uses it. If the file has a mistake, the app goes back to the built-in texts and tells you.

## Get it

<p align="center">
  <a href="https://github.com/Muhammad-saad-2000/tadhkira/releases/latest/download/Tadhkira.dmg"><img src="docs/download.png" width="320" alt="Download for Mac. Free, for macOS 12 or later."></a>
</p>

1. **[Download Tadhkira.dmg](https://github.com/Muhammad-saad-2000/tadhkira/releases/latest/download/Tadhkira.dmg)**, open it, and drag Tadhkira to Applications.
2. Open it. The first time, macOS says it can't check the app, because it isn't registered with Apple. If you trust it, go to **System Settings → Privacy & Security**, scroll down and press **Open Anyway**. Apple explains it [here](https://support.apple.com/en-us/102445).
3. Look for the book and crescent in your menu bar. If the bar is full, macOS may hide the icon; open Tadhkira again from Applications to reach the settings.

It needs macOS 12 or later, on Apple silicon or Intel (the Intel side has not been tested yet). New versions don't install themselves; come back here for them.

<details>
<summary><b>Or build it yourself</b></summary>

You need a Mac with Apple silicon, [Node](https://nodejs.org) 22.13 or later, and Xcode.

```bash
git clone https://github.com/Muhammad-saad-2000/tadhkira.git
cd tadhkira
npm ci
npm run package
cp -R release/mac-arm64/Tadhkira.app /Applications/
open /Applications/Tadhkira.app
```

</details>

If Tadhkira helps you remember, share it with someone. ⭐ A star helps others find it.

## بالعربي

<div dir="rtl">

**تذكرة** تطبيق صغير للـ Mac. وسط زحمة يومك يظهر فوق الشاشة كارت فيه آية أو حديث أو دعاء بخط عربي جميل، ويختفي لوحده أو لما تدوس عليه. إنت اللي بتحدد يظهر كل قد إيه.

- 30 نص بالتشكيل الكامل، والمصدر مكتوب تحت كل واحد.
- اختيار عشوائي، ومفيش نص بيتكرر قبل ما الباقي كله يظهر.
- 5 ألوان جاهزة، وتقدر تعمل ألوانك وتحفظها.
- المواعيد والنصوص كلها تتغير من الإعدادات.
- من غير حساب ولا إعلانات ولا إنترنت.

**[حمّل تذكرة للـ Mac](https://github.com/Muhammad-saad-2000/tadhkira/releases/latest/download/Tadhkira.dmg)**

</div>

## Credits

Tadhkira is a modified version of [BreakTimer](https://github.com/tom-james-watson/breaktimer-app) by Tom Watson and its contributors, who made the solid timer underneath.

- **Quran text:** [Tanzil Project](https://tanzil.net), Tanzil Quran Text (Simple, Version 1.1), Copyright (C) 2007-2026 Tanzil Project, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The words are verbatim; some cards show part of an ayah. Please do not change them.
- **Hadith text:** [Open-Hadith-Data](https://github.com/mhashim6/Open-Hadith-Data) and [hadith-api](https://github.com/fawazahmed0/hadith-api).
- **Recitation in the video:** Quran 13:28 by Muhammad Siddiq al-Minshawi, from [MP3Quran](https://mp3quran.net).
- **Fonts:** [Rakkas](https://fonts.google.com/specimen/Rakkas) by Zeynep Akay, and IBM Plex Sans Arabic by IBM. Both under the SIL Open Font License; the licence texts are in `app/renderer/public/fonts`.

<details>
<summary><b>What changed from BreakTimer</b></summary>

Changed in December 2026 by Mohammed Saad, starting from BreakTimer 2.1.0 (commit `2d67243`):

- The break window became a reminder card, with a text collection and a random pick.
- Removed snooze, skip, backdrop, sounds, plain notifications, idle detection and automatic updates.
- Arabic, right-to-left interface; new fonts, colours, name, app id and icon.

</details>

Want to work on the code? See [DEVELOPMENT.md](DEVELOPMENT.md).

**Licence:** GPL-3.0-or-later, the same as BreakTimer. See [LICENSE.md](LICENSE.md). There is no warranty.
