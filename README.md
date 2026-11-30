# Mission Ops Center · clickable prototype

A static, front-end-only prototype of the Mission Ops Center web app (SC Tech).
It uses sample data only; "today" in the prototype is Wed 25 Nov 2026.

## Run it

No build step. Any static web host works.

**GitHub Pages**

1. Create a repository and add every file and folder in this package at the repository root
   (`index.html` must be at the top level). Every file sits in one folder; there are no subfolders.
2. In the repository: **Settings › Pages › Build and deployment**, set **Source** to
   *Deploy from a branch*, choose your branch (for example `main`) and the `/ (root)` folder, then **Save**.
3. After a minute or two the site is at `https://<your-account>.github.io/<repository>/`.

**On your own computer**

Pages load their scripts with relative paths, so serve the folder rather than double-clicking a file:

```
cd mission-ops-center-prototype
python3 -m http.server 8000
```

then open http://localhost:8000/ (it opens the Status screen).

## What is in the package

| Path | What it is |
|---|---|
| `index.html` | Opens the Status screen |
| `StatusBoard.html`, `DailyLog.html` (Log, list view), `Log.html` (Log, grid view), `NewStatusEntry.html`, `ETICs.html`, `EticArchive.html`, `FlyingSchedule.html` (Sortie Schedule), `ImportSchedule.html`, `ScheduleTemplate.html`, `CannBall.html`, `EngJoap.html`, `AircraftHistory.html` | App screens |
| `dc-lite.js` | Small runtime that renders each page's template (in the page's `text/x-dc-template` script) with its logic class (`text/x-dc` script) |
| `tokens.css`, `bundle.css`, `bundle.js` | SC Tech design system: tokens and component bundle |
| `react.production.min.js`, `react-dom.production.min.js` | React 18.3.1 (licence: `REACT-LICENSE.txt`) |
| `sctech-logo.png` | SC Tech logo |

## Editing a screen

Each `.html` page holds two scripts:

- `<script type="text/x-dc-template">`: the screen's markup. `{{name}}` inserts a value;
  `<sc-for list="{{items}}" as="item">` repeats; `<sc-if value="{{flag}}">` shows or hides;
  `<x-import component-from-global-scope="SCTechDesignSystem_9f6dac.PrimaryButton">` uses a design-system component.
- `<script type="text/x-dc" data-dc-script>`: the screen's logic. `renderVals()` returns the values the markup uses.

## Prototype limitations

- Each screen keeps its own copy of the sample data. A change made on one screen (editing a sortie,
  saving a log entry, completing an ETIC item, adding a Red Ball) does not appear on the other screens.
- Changes reset when a page is reloaded. Nothing is saved to a server.
- There is no sign-in. The user shown in the header is sample data, and Sign Out returns to the Status screen.

In the real app every screen reads and writes the same records in the database.
