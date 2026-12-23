# Habitly — Development Guide

This document explains Habitly's project structure, application architecture, development workflow, and conventions for maintaining the codebase.

## 1. Development Setup

### Prerequisites

- A modern web browser
- Visual Studio Code or another code editor
- Live Server extension (recommended)

### Run the Application

1. Open the Habitly project folder in your code editor.
2. Open `index.html`.
3. Start Live Server or another local HTTP server to run the application.

Habitly uses native JavaScript ES modules and browser APIs. No package manager, build tool, or dependency installation is required.

> Run the project through Live Server or another local HTTP server when working with JavaScript modules. Opening the HTML file directly with a `file://` URL may prevent module imports from loading in some browsers.

## 2. Project Structure

```text
habitly/
│
├── assets/
│   └── images/                  # README screenshots
│
├── css/
│   ├── base/
│   │   ├── global.css
│   │   ├── reset.css
│   │   └── variables.css
│   │
│   ├── components/
│   │   ├── animations.css
│   │   ├── components.css
│   │   └── layout.css
│   │
│   ├── responsive.css
│   └── style.css
│
├── docs/
│   └── DEVELOPMENT.md
│
├── js/
│   ├── components/
│   │   ├── habitRenderer.js
│   │   ├── insights.js
│   │   ├── quote.js
│   │   └── themeToggle.js
│   │
│   ├── data/
│   │   └── habits.js
│   │
│   ├── services/
│   │   ├── quoteService.js
│   │   └── storage.js
│   │
│   ├── utils/
│   │   ├── date.js
│   │   ├── stats.js
│   │   └── streak.js
│   │
│   ├── app.js
│   └── themeInit.js
│
├── .gitignore
├── index.html
└── README.md
```

### Directory and File Responsibilities

| File or directory    | Responsibility                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------- |
| `index.html`         | Defines the page structure, interface elements, stylesheet entry point, and JavaScript module entry point. |
| `assets/`            | Holds static image and icon assets.                                                                        |
| `css/base/`          | Contains design variables, reset rules, and global styles.                                                 |
| `css/components/`    | Contains application layout and component-specific styles.                                                 |
| `css/responsive.css` | Contains responsive adjustments and accessibility-related media queries.                                   |
| `css/style.css`      | Main CSS entry point that imports the other stylesheets.                                                   |
| `js/app.js`          | Initializes the application and coordinates habit interactions, rendering, persistence, and quote loading. |
| `js/components/`     | Contains UI rendering and quote-display modules.                                                           |
| `js/data/habits.js`  | Provides the initial habit data.                                                                           |
| `js/services/`       | Contains browser-storage and external quote API operations.                                                |
| `js/utils/`          | Contains reusable date and streak calculation utilities.                                                   |
| `docs/`              | Contains project development documentation.                                                                |
| `README.md`          | Provides the project overview, features, technologies, and setup instructions.                             |

## 3. Application Architecture

Habitly uses native JavaScript ES modules and separates application responsibilities into focused files.

### `js/app.js`

Acts as the application entry point. It loads the initial habit state, connects user interactions to application logic, updates the interface, persists habit changes, and initializes the daily quote.

### `js/data/habits.js`

Contains the initial habit data used when no valid saved data is available.

A habit follows this general data structure:

```js
{
  id: "unique-id",
  name: "Read for 20 minutes",
  emoji: "📚",
  completedDates: []
}
```

`completedDates` stores the dates on which the habit was completed. The application uses these dates to determine daily completion and calculate streaks.

### `js/components/habitRenderer.js`

Responsible for rendering the habit list and updating the habit-related interface from the current application data.

Keeping rendering logic separate from the main application entry point makes the UI easier to maintain.

### `js/components/quote.js`

Manages the daily quote display, including its loading, successful response, and fallback presentation states.

### `js/services/storage.js`

Handles reading and writing habit data through the browser's `localStorage`.

- Uses a dedicated storage key for Habitly data.
- Serializes habit data with `JSON.stringify()`.
- Parses saved data with `JSON.parse()`.
- Uses `try...catch` to handle storage and parsing failures.
- Validates saved habit data before accepting it.
- Returns initial habits when saved data is missing or invalid.
- Reports whether a save operation succeeded.

The application stores data in the current browser. It does not synchronize habits between devices or browsers.

### `js/services/quoteService.js`

Retrieves a random quote from the DummyJSON Quotes API using the Fetch API and `async/await`.

The quote display has a fallback so the interface can still show content when the request fails or the API is unavailable.

### `js/utils/date.js`

Contains date-related helpers used by the application. Completion dates are handled as local calendar dates to avoid unintended date changes caused by UTC conversion.

### `js/utils/streak.js`

Contains the logic for calculating a habit's current streak from its recorded completion dates.

### `js/components/insights.js`

Renders the best streak, the weekly completion rate and the 7-day chart. It remembers the previous values so only changed bars animate.

### `js/components/themeToggle.js` and `js/themeInit.js`

`themeInit.js` sets the theme before the page draws, which avoids a flash of the wrong colors. `themeToggle.js` handles the header button, saves the choice and follows the system setting until the visitor chooses.

### `js/utils/stats.js`

Pure functions for the best streak and the 7-day figures.

- **Daily percentage:** habits completed that day ÷ current number of habits.
- **Weekly rate:** completions in the last 7 days ÷ (current number of habits × 7).
- With no habits, every figure is 0.

## 4. Application Data and Persistence

Habitly maintains its active habit data in JavaScript while the application is running. Changes are written to `localStorage` so they can be restored when the page is loaded again.

The general data flow is:

1. The application starts and requests saved habits from the storage service.
2. If valid saved data exists, it is loaded; otherwise, the initial habit data is used.
3. The habit interface is rendered from the active data.
4. When a user adds, completes, or deletes a habit, the application updates its active data.
5. The updated data is saved to `localStorage`.
6. The interface reflects the latest application state.

### Storage Keys

| Key                 | Value                                                        |
| ------------------- | ------------------------------------------------------------ |
| `habitly_habits_v1` | Array of habits                                              |
| `habitly_theme`     | `light` or `dark`, saved only after the visitor chooses one |

### Storage Limitations

- Data is local to the browser and device where it was created.
- Data is not backed up to a server or synchronized across browsers.
- Clearing the browser's site data removes the saved habits.
- If browser storage is unavailable or a write fails, the application reports that the change may not persist after a refresh.

## 5. Daily Quote API

Habitly uses the following endpoint:

```text
https://dummyjson.com/quotes/random
```

The quote service requests a random quote and returns the response data to the quote component.

The interface accounts for these states:

- **Loading:** Displays a loading message while the request is in progress.
- **Success:** Displays the quote and its author when valid response data is received.
- **Fallback:** Displays fallback content if the request fails or the response cannot be used.

When changing the quote integration, keep network-request logic in `quoteService.js` and quote presentation logic in `quote.js`.

## 6. CSS Architecture

Styles are separated by responsibility to keep the code organized, reusable, and easier to maintain.

### `base/variables.css`

Contains shared CSS custom properties used throughout the application, such as:

- Brand and accent colors
- Background and surface colors
- Text colors
- Borders and shadows
- Typography
- Spacing
- Container dimensions
- Border radii
- Transition values

Reuse existing variables when changing the visual theme instead of introducing unnecessary hardcoded values.

### `base/reset.css`

Provides a consistent starting point by resetting browser defaults and applying shared box-sizing rules.

### `base/global.css`

Contains application-wide styles, including base typography, body styling, shared element defaults, and global utility styles.

### `components/layout.css`

Controls the main page layout, including the content container, header, main content area, and footer.

### `components/components.css`

Contains styles for the application's interface components, such as the dashboard sections, summary cards, habit form, habit cards, and quote area.

### `components/animations.css`

Contains the card fade-in, button pop, streak bump and chart growth. All of them run only when the visitor has not asked for reduced motion.

### Theming

Light values are defined under `:root` and dark values under `:root[data-theme="dark"]`. Add new colors in `variables.css` and check both themes. The `theme-transition` class adds the color fade only while the theme is changing.

### `responsive.css`

Contains media queries for smaller viewports and supported accessibility preferences such as reduced motion.

### `style.css`

Acts as the main stylesheet and imports the other CSS files in a deliberate order:

1. Design variables
2. CSS reset
3. Global styles
4. Layout styles
5. Component styles
6. Animations
7. Responsive styles

The HTML document references this entry point:

```html
<link rel="stylesheet" href="css/style.css" />
```

## 7. Styling and JavaScript Conventions

### CSS

- Reuse existing CSS custom properties for colors, spacing, typography, shadows, and radii.
- Keep global styles separate from component-specific styles.
- Use descriptive class names that communicate an element's purpose.
- Prefer CSS Grid and Flexbox for layout.
- Avoid duplicating declarations or adding conflicting overrides.
- Keep responsive adjustments in `responsive.css` where practical.
- Avoid inline styles for new component styling.

### JavaScript

- Use ES module imports and exports to keep responsibilities separated.
- Keep DOM rendering code in the relevant component modules.
- Keep browser storage and API requests in service modules.
- Put reusable date and streak logic in utility modules.
- Validate user input before changing application data.
- Use `textContent` when displaying text received from an external API or user input.
- Handle expected storage and network failures gracefully.
- Avoid duplicating application logic across modules.

## 8. Responsive Design and Testing

The interface uses responsive CSS to accommodate desktop, tablet, and mobile viewports. The stylesheet includes breakpoint adjustments for smaller screens.

Use browser developer tools to test representative viewport widths:

| Viewport width | Test target   |
| -------------- | ------------- |
| `360px`        | Narrow mobile |
| `480px`        | Mobile        |
| `768px`        | Tablet        |
| `1280px`       | Desktop       |

Check the following:

- No unintended horizontal page overflow.
- Header content remains aligned and readable.
- Summary cards and habit cards fit the available width.
- Form controls remain usable on smaller screens.
- Text remains readable and does not overlap.
- Footer content fits within the viewport.

Also test intermediate widths when changing layout rules, particularly around existing breakpoints.

## 9. Accessibility Guidelines

Maintain accessibility when adding or modifying interface elements.

- Use semantic HTML elements such as `header`, `main`, `section`, and `footer`.
- Associate form labels with their corresponding inputs.
- Provide accessible names for interactive controls.
- Use appropriate heading levels to preserve document hierarchy.
- Keep keyboard focus indicators visible.
- Use `aria-hidden="true"` for decorative elements when appropriate.
- Provide meaningful alternative text for informative images.
- Respect the user's reduced-motion preference.
- Ensure interactive controls can be used with a keyboard.
- Keep buttons at least 44px tall.
- Maintain a text contrast of at least 4.5:1 in both themes.
- Restore keyboard focus when a re-render replaces the focused element.

## 10. Maintenance and Verification

Before considering a change complete:

1. Check the affected component at desktop and mobile widths.
2. Verify that existing layout and interactions have not regressed.
3. Test habit creation, validation, completion, undo, and deletion when relevant.
4. Refresh the page and confirm that saved habit data is restored.
5. Test the quote loading and fallback states when changing quote-related code.
6. Check the browser console for errors.
7. Run `git diff --check` before committing.
8. Remove obsolete or duplicate code and styles.
9. Check both themes and turn on reduced motion.
10. Delete every habit and confirm the stats and chart show 0.

Work on one branch per feature (`feature/...`, `docs/...`) and merge it into `main`.

Keep changes focused and preserve the separation of responsibilities across the project.