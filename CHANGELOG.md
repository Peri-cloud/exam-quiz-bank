# Changelog
## 2.1.0
- Crash safety net, error note kept on device, version shown in Settings > About
- CI syntax and structure checks on every push
- Pinned Capacitor 7, versionCode from build number, signed release APK
## 2.0
- Bottom navigation, master search with filters, Settings, backup/restore, new icon
## 1.0
- SSC + RRB question bank, practice, mock tests, daily practice with streak

## 2.3.0
- Optional account (email + password) with progress sync via Supabase; delete account; privacy policy updated

## 2.3.1
- Exit confirmation on back button at home; sync when app goes to background or closes

## 2.4.0
- Synthesized sound set (soft bell, low tone, tap, completion), sound on by default and in the Toolkit
- Motion polish: screen/list entrance, wrong-answer shake, correct glow, sheet slide, confetti on 80%+ sessions, score count-up
- Toolkit home: mastery ring, quick drill, SVG icons, in-a-row streak

## 2.5.0
- Permanent test IDs; saved progress, bookmarks, review, part choice and last practice no longer depend on list position; one-time upgrade of old saves with backup (sqx_backup_pre_ids); cloud sync normalises old keys

## 2.6.0
- Question data split into data/<EXAM>-<YEAR>.js packs loaded on demand; index.html is now small; tools/add_pack.py validates and adds questions

## 2.7.0
- Auto-sync 8 s after any progress change; periodic sync every 60 s

## 2.7.1
- Set new password screen for reset-email links

## 2.7.2
- Reset and sign-up emails now carry the app address (redirect_to), fixing links that landed on the bare github.io root
