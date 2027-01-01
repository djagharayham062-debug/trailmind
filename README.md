# TrailMind

A mobile-first hiking app: find a trail, see its route and your GPS position on a
map, and keep safety information close. English and Arabic (right-to-left).

This is a first prototype. **Route lines are approximate sample data. Do not
navigate by them.**

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests
npm run build      # type-check and build to dist/
npm run preview    # serve the build
```

## Test on an Android phone

Android browsers only share GPS with HTTPS pages (or `localhost`), so opening
`http://192.168.x.x` shows the app but blocks location.

**Same Wi-Fi, quickest**

1. Run `npm run dev:phone` and open the `https://192.168.x.x:5173` "Network" address in Chrome on the phone.
2. Chrome warns about the certificate because it is self-signed. Choose Advanced, then Proceed.
3. Open a trail, tap Start hike, tap Show my location and allow access.

Offline opening and installing do not work this way; use one of the options below.

**USB cable, no certificate warning**

1. Turn on USB debugging on the phone and connect it.
2. Run `npm run build && npm run preview` on the computer.
3. In desktop Chrome open `chrome://inspect/#devices`, choose Port forwarding and forward `4173` to `localhost:4173`.
4. Open `http://localhost:4173` on the phone.

**Hosted, no computer needed afterwards**

Push to GitHub, set Settings > Pages > Source to GitHub Actions, then run the
"Deploy to GitHub Pages" workflow by hand from the Actions tab. The published
site is public. In Chrome, use Add to Home screen to install it.

**Worth checking:** deny location; turn off location in quick settings; switch to
airplane mode with the map open; change language; tap an emergency number and
confirm the dialler opens (do not place the call).

## Structure

```
src/
  App.tsx          Routes and page frame
  screens/         One file per screen
  components/      Reusable interface parts
  hooks/           GPS, connection, clock, emergency numbers
  data/            Sample trails, emergency numbers, checklist
  i18n/            English and Arabic text, number formatting
  lib/             Search, distances, phone links, saved state, tests
  styles.css       Colours, layout, animation
public/            Icons
```

`ar.ts` is typed against `en.ts`, so a missing translation fails the build.

## Safety rules in the code

- **SOS never claims an alert was sent.** No rescue service is connected. The
  screen says so and offers dialler links, coordinates and a draft text message.
- **Emergency numbers start as "not confirmed".** `src/data/emergency.ts` lists a
  source for each country. The hiker confirms or edits them, and editing resets
  the confirmation. The call buttons work either way.
- **Numbers are checked against GPS.** If the position is in a different country
  from the chosen one, SOS and the map say so and offer to switch. The check uses
  simplified outlines stored in the app (`src/data/borders.json`), works offline
  and can be wrong near a border, so it never switches by itself.
- **No invented weather.** Forecasts come from Open-Meteo for the highest point of
  each trail. If loading fails the app says so. A saved copy is marked old after
  3 hours and dropped after 24. Hazard labels use simple thresholds in
  `src/lib/weather.ts`; they are prompts, not official warnings.
- **Old positions look old.** The marker turns grey when GPS drops or goes a minute without an update.

The numbers were checked between 27 December 2026 and 1 January 2027 using web search results for the
listed sources, not by contacting local authorities. Have someone verify them in
each country before a public release.

## Data and privacy

Settings, the personal contact and the current hike are stored only in this
browser (`localStorage`). There is no TrailMind server and there are no API keys.
Map images come from OpenStreetMap, which therefore sees the map area requested.
Its public tile server suits a prototype, not a launched app.

Forecasts come from [Open-Meteo](https://open-meteo.com/), which needs no key and
requires the credit shown in the app. Its free service is for non-commercial use,
so a commercial launch needs a paid plan or another provider. The app sends it
the trail's coordinates, never the hiker's position.
