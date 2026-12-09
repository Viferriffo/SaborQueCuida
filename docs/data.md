# Data and project files

All recipe and nutrition data is stored as plain JavaScript files in `js/`. There is no database or server.

| File | Contents |
|---|---|
| `js/ingredientes.js` | Nutrients per 100 g for each ingredient (USDA FoodData Central and BEDCA), plus the categories used in the shopping list. |
| `js/recetas-1.js` to `js/recetas-5.js` | The recipes. Each file adds its recipes to `window.RECETAS`. |
| `js/nutricion.js` | Daily targets for each CKD stage (KDOQI 2020) and the calculation behind the traffic-light rating. |
| `js/guia.js` | Content of the Guide section, including the list of sources. |
| `js/modo-cocina.js` | Cooking mode and its timers. |
| `js/app.js` | Views, filters, weekly menu, shopping list, fluid log and profile. |
| `sw.js` | Service worker. Change `VERSION` when you publish large changes so phones download the new files. |

## Adding a recipe

Copy an existing recipe in any `recetas-*.js` file and change its fields. Every ingredient it uses must exist in `js/ingredientes.js`, because nutrients are calculated from that table. The app shows the new recipe and evaluates it for each stage automatically.

## Data storage

The user's profile, favorites, menu, shopping list and fluid log are saved in the browser's `localStorage`, on that device only.
