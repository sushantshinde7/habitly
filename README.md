# Habitly

A habit tracker built with vanilla JavaScript that helps you complete daily habits, keep streaks alive and see your progress over the week.

**[Live demo](https://sushantshinde7.github.io/habitly/)**

| Light | Dark |
| --- | --- |
| ![Habitly in light mode](assets/images/habitly-light.png) | ![Habitly in dark mode](assets/images/habitly-dark.png) |

## Features

### Habit tracking
- Add habits with an emoji, and delete them after a confirmation.
- Mark a habit complete for today, or undo it.
- Empty names and duplicate habits are rejected.
- Filter by **All**, **Done today** or **Pending**. The filter stays selected while you work.

### Progress and insights
- A streak counter on every habit. A streak stays alive until a full day is missed.
- A 7-day chart of completion percentages, with today highlighted.
- Live stats for habits done today, best current streak and weekly completion rate.

### Design and experience
- Light and dark themes. The first visit follows your system setting, and your choice is remembered.
- Card fade-ins, a completion pop, growing chart bars and a streak bump.
- Animations are reduced for visitors who prefer less motion.
- Responsive layout that works down to 360px wide.
- A daily motivational quote, with a fallback if it cannot load.

### Accessibility
- Touch-friendly buttons, at least 44px tall.
- Visible focus outlines, and focus is kept after completing or deleting a habit.
- Descriptive labels for buttons and the chart.
- Readable text contrast in both themes.

## Tech stack

- **HTML5** with semantic structure
- **CSS3**: custom properties, Grid, Flexbox and animations
- **JavaScript** (ES modules), with no frameworks or libraries
- **localStorage** for habits and the theme choice
- **Fetch API** with the [DummyJSON Quotes API](https://dummyjson.com/quotes/random)
- **Inter** from Google Fonts
- **GitHub Pages** for hosting

## Run locally

```bash
git clone https://github.com/sushantshinde7/habitly.git
cd habitly
```

Open the folder in Visual Studio Code and start `index.html` with the Live Server extension. There is nothing to install or build. Opening the file directly will not work, because ES modules need a local server.

## Project structure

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

## Your data

Habits are saved only in your browser. They do not sync between devices, and clearing site data removes them.

## Documentation

See the [development guide](docs/DEVELOPMENT.md) for the project structure and conventions.

## License

This project is available for personal learning and development purposes.