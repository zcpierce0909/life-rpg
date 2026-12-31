# Life RPG

Level up your real life: quests, skill trees, dream bosses and loot. An installable, offline phone app.

Open the site in Safari on iPhone, tap Share, then **Add to Home Screen**.

## The System

- **Daily Quest:** up to 3 must-dos picked from the day's quests (or up to 5 chosen by the player). Clearing them pays bonus XP and gold.
- **Penalty Zone:** a missed Daily Quest gives one small make-up quest the next day. Nothing is ever taken away.
- **Hunter rank:** E to S. Each rank needs a level and a 7-day exam, and adds +5% XP.
- **Gates:** focus timers from 15 minutes (E) to 2 hours (S), usually tied to one of today's quests. Only the start time is stored, so the timer survives a locked phone or a closed app.
- **Rest days:** weekends (one switch), single days, or a date range. No Daily Quest, penalty or check-ins; streaks hold, a rank exam pauses, and finished quests still pay. A miss just before time off waits until the first day back.
- **Weekly report:** every Sunday, last week's XP by skill tree, quests, streaks and a suggested focus.

Rewards are recorded once per key in `claims`, so two synced devices can't both be paid for the same thing.

## Sync

**Settings > Sync my devices** keeps one save across devices, in a secret gist in the player's own GitHub account. The key is stored only on each device and never in this repository. Both devices can be used offline; changes are merged the next time each one connects.

When changing any file, bump `VERSION` in `sw.js` so phones pick up the update.
