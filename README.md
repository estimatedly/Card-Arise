# Card Arise website

Official static website for [Card Arise](https://play.google.com/store/apps/details?id=com.arisecard.game), a free Android collectible card battle game.

This site is built for GitHub Pages. The live domain is [cardarise.com](https://cardarise.com/).

## Pages

- `/` — game introduction, realms, card showcase, screenshots, FAQ
- `/cards/` — card database (all cards, filters) and `/cards/<name>/` — one page per card
- `/realms/` and `/realms/<realm>/` — the six realms
- `/skills/` — skills and sigils guide
- `/how-to-play/`, `/game-modes/`, `/faq/` — guides
- `/gift-codes/` — how to redeem official gift codes (this page does not publish live code strings)
- `/privacy/` — privacy policy (Play listing URL)
- `/delete-account/` — account deletion instructions (Play listing URL)
- `/download/` — Google Play download only (no APK files)

Pages are generated from the game's card data by a build script kept outside this repo.

Current game version shown on the site: **1.1.54**.

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://127.0.0.1:8080/
