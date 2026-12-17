# Diza's birthday site

Part 1 is always open. Part 2 opens on **Friday 18 December 2026 at 10:30 PM India time**, with your PIN.

## 1. Make it yours

| What | Where |
| --- | --- |
| Everything before the unlock (chat, reasons, show titles) | `src/content.js` |
| The date you started dating | `togetherSince` in `src/content.js` |
| Photos before the unlock | `public/photos/` |
| Secret text (fillings, delivery, letter) | `secret/content.json` |
| Photos at the end of the letter | `secret/photos/` as `us-1.jpg`, `us-2.jpg`, `us-3.jpg` |
| The PIN (4 to 8 digits) | `BIRTHDAY_PIN` in `secret/keys.env` |

Photo names for `public/photos/` (all `.jpg`, ideally under 500 KB each):

- `diza`: her, square
- `me`: you, square
- `hero`: the big Dizaflix banner, wide
- `01` to `06`: the Photos app only
- `flix-4`, `flix-5`, `flix-6`: Dizaflix tiles (Right Now, Your Smile, Late Night Calls)
- `08`: the "You" tile on Dizaflix
- `scene-1`, `scene-2`, `finale`: episode backgrounds, wide
- `wallpaper`: optional desktop wallpaper, wide

A missing photo shows a soft coloured tile with a heart.

Anything in `public/` can be seen by anyone with the link. Keep the surprise inside `secret/`.

## 2. Preview it

```
npm run dev             the site as it is right now
npm run vault           encrypts the secret part; run it after any change in secret/
npm run dev:almost      pretends it is 20 seconds before the unlock
npm run dev:unlocked    pretends the time has passed, so you can try Part 2
```

To replay Part 2 from the PIN, use a private/incognito window.

## 3. Put it online (once)

```
npx vercel login
npx vercel link
npx vercel env add BIRTHDAY_PIN production
npx vercel env add VAULT_KEY production
npm run deploy
```

The two `env add` commands ask for a value. Copy both from `secret/keys.env`. `VAULT_KEY` is filled in the first time you run `npm run vault`.

Send her the main production address Vercel gives you (`something.vercel.app`), not a long preview address, which may ask for a login. Pick a project name that doesn't spoil the surprise.

## 4. Change something later

Edit, then run `npm run deploy` again. If you change the PIN, also update it on Vercel (project > Settings > Environment Variables) **before** deploying.

## 5. Before you send the link

- Open it on your phone and a laptop, on mobile data as well as Wi-Fi.
- Check that the countdown is running and the keypad refuses the real PIN.
- You can't test Part 2 on the live site before the time, so test it with `npm run dev:unlocked`.

On the night, "Look up." is your cue to hand over the real thing.
