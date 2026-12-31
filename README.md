# Life RPG

Level up your real life: quests, skill trees, dream bosses and loot. An installable, offline phone app.

Open the site in Safari on iPhone, tap Share, then **Add to Home Screen**.

## The System

- **Daily Quest:** up to 3 must-dos picked from the day's quests (or up to 5 chosen by the player). Clearing them pays bonus XP and gold.
- **Penalty Zone:** a missed Daily Quest gives one small make-up quest the next day. Nothing is ever taken away.
- **Hunter rank:** E to S. Each rank needs a level and a 7-day exam, and adds +5% XP.

Rewards are recorded once per key in `claims`, so two synced devices can't both be paid for the same thing.

## Sync

**Settings > Sync my devices** keeps one save across devices, in a secret gist in the player's own GitHub account. The key is stored only on each device and never in this repository. Both devices can be used offline; changes are merged the next time each one connects.

When changing any file, bump `VERSION` in `sw.js` so phones pick up the update.
