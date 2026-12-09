# Sabor que Cuida

Sabor que Cuida is a recipe book and meal planner for people with chronic kidney disease (CKD) and the people who cook for them. A kidney diet limits sodium, potassium, phosphorus and, depending on the stage, protein and fluids. This makes everyday cooking hard to plan. The app evaluates every recipe for the person's CKD stage, adjusts protein portions automatically, and helps plan the week and keep track of fluids. It works offline and stores everything in the browser. The interface is in Spanish.

**Live demo:** https://viferriffo.github.io/SaborQueCuida/

![Recipe list on desktop](screenshots/desktop.jpg)

## Features

- 102 recipes with no added salt: breakfasts, lunches, afternoon snacks, dinners and drinks.
- A traffic-light rating for each recipe based on the selected profile: CKD stages 1–2, 3, 4, stage 5 without dialysis, hemodialysis or peritoneal dialysis. Protein portions are adjusted to the stage.
- Nutrients per serving: energy, protein, sodium, potassium, phosphorus, calcium, iron, vitamins A and C, and fiber.
- Search by dish or ingredient. Filters for meal type, quick recipes (20 minutes or less), vegetarian, dairy-free and favorites. Recipes can be sorted by lowest potassium, phosphorus, protein or sodium.
- Cooking mode: full screen with large text, one step at a time, an ingredient checklist, and timers with an alarm that are detected from each step.
- "Tengo en casa" (what's in the pantry): mark the ingredients you have and see what you can cook.
- A weekly menu with automatic suggestions, daily nutrient totals and a shopping list generated from it. The recipe, menu and shopping list can be printed.
- A daily fluid log with quick buttons (glass, cup, soup, ice and others), a ring that shows what is left of the daily limit, and a 7-day history. On hemodialysis, the limit is estimated as 500 ml plus urine output.
- A guide with a food traffic light, cooking techniques to lower potassium (double boiling), warnings and sources.
- Works offline after the first visit. Profile, favorites, menu, shopping list and fluid log are saved in the browser.

<img src="screenshots/mobile.jpg" alt="Fluid log on a phone" width="300">

## Built with

- HTML5, CSS3 and JavaScript (no frameworks, no build step)
- Service worker and Web App Manifest (installable, works offline)
- Web Audio API, Notifications API and Screen Wake Lock API for the cooking mode timers
- localStorage for data
- Nutrition data from USDA FoodData Central and BEDCA, and targets based on the KDOQI 2020 nutrition guideline

More details about the data files and how to add a recipe are in [docs/data.md](docs/data.md).

## Run locally

Clone the repository:

```bash
git clone https://github.com/Viferriffo/SaborQueCuida.git
cd SaborQueCuida
```

The app works if you open `index.html` directly in Chrome or Edge. The service worker (offline mode) is only registered over `http://localhost` or HTTPS, so to test it, serve the folder with any static server, for example:

```bash
npx serve
```

Then open the address it prints (usually http://localhost:3000).

## Install as an app

1. Open https://viferriffo.github.io/SaborQueCuida/ in Chrome, on a computer or on Android.
2. On a computer, click the install icon at the right end of the address bar. On Android, open the menu (three dots) and choose **Install app** or **Add to home screen**.
3. The app opens in its own window and works without a connection.

On iPhone, open the page in Safari, tap Share and choose **Add to Home Screen**.

## Disclaimer

This app helps with cooking and planning. It does not replace the advice of a nephrologist or a dietitian. Nutritional values are estimates based on food composition tables and can vary with brand, variety and preparation.
