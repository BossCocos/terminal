# Archive Terminal — quick setup

A one-day, single-page mystery terminal. Static files are hosted on GitHub Pages; Supabase provides login and the shared public forum.

## Files
- `index.html` — page structure
- `style.css` — old CRT look
- `script.js` — commands, sample archive files, forum, finale
- `supabase.sql` — database table and policies
- `assets/audio/recording.mp3` — put your own recording here (optional)

## 1. Supabase setup
1. Create a Supabase project.
2. In Authentication, create two users:
   - `player@example.com`
   - `entity@example.com`
3. Set the player's password to the full key you give the player, e.g. `PLAYER-some-secret`.
4. Set the admin password to your full key, e.g. `ENTITY-another-secret`.
5. In `script.js`, replace `playerEmail`, `adminEmail`, `supabaseUrl`, and `supabaseAnonKey`.
6. Change `decryptCode` to your puzzle solution.
7. Run `supabase.sql` in the Supabase SQL Editor.

The access key prefix must be `PLAYER-` or `ENTITY-`. The key itself is the Supabase password and is not stored in the source code.

## 2. Audio
Put your audio file at `assets/audio/recording.mp3`, or change `recordingPath` in `script.js`. Browsers may block autoplay; the player might need to click/tap once.

## 3. Edit story files
Edit the `FILES` object near the top of `script.js`. Each file has:
- `content`: array of lines
- `glitch`: `true` or `false`

## 4. Commands
`HELP`, `CLEAR`, `STATUS`, `LOGOUT`, `LS`, `CAT [file]`, `DECRYPT [code]`, `CHAT`, `FINALE`.

`CHAT` opens the public forum immediately. `FINALE` becomes available after a successful `DECRYPT`.

## 5. Deploy
Upload the contents of this folder to a GitHub repository. In GitHub:
Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Security note
This is a small one-off ARG, not a secure private messaging product. The browser code is public. Do not put private secrets, service-role keys, or sensitive real-world information in the files. Supabase RLS restricts message inserts to authenticated users, but any authenticated player can read the forum.
