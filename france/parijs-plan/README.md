# Parijs – dagplan

Interactieve kaart van onze dagtrip naar Parijs (Montmartre → Louvre → Tuilerieën → Galeries Lafayette → Champs-Élysées → Eiffeltoren) met uren, pijltjes, reistips en foto's die bij het licht van het uur passen.
Werkt op pc, iPhone en Android.

## Bestanden
- `index.html`, `style.css`, `app.js` – de pagina
- `data.js` – **hier pas je stops, uren en foto's aan** (licht per foto: `morning`, `day`, `dusk`, `night`, `indoor`)
- `fotos/` – geoptimaliseerde foto's, `fotos/thumbs/` – miniaturen
- `manifest.webmanifest`, `sw.js`, `icon-*.png` – om de pagina als app op je startscherm te zetten

## Lokaal openen
Dubbelklik `index.html` (internet nodig voor de kaart). Of in deze map: `python -m http.server 8000` en ga naar http://localhost:8000.

## Op GitHub Pages zetten
1. Maak een repository op github.com en upload de **inhoud van deze map** (of gebruik `git init`, `git add .`, `git commit`, `git push`).
2. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
3. Na een minuut staat de site op `https://<gebruikersnaam>.github.io/<repo>/`.
4. Op de gsm: open de link. iPhone: Deel → *Zet op beginscherm*. Android: ⋮ → *App installeren* / *Toevoegen aan startscherm*.

## Let op
- Kaart: CARTO/OpenStreetMap-tegels (© OpenStreetMap-bijdragers, © CARTO).
- Controleer of je de rechten hebt op de foto's voor je ze publiek zet; sommige hebben een watermerk. Gebruik anders een private repository of vervang ze door eigen foto's.
- Reistijden zijn schattingen; check ze op de dag zelf.
