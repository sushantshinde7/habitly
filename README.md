# Habitly — Build Better Habits

Habitly is a responsive habit-tracking web application designed to help users build consistent daily routines and monitor their progress. It features a clean dashboard with habit cards, progress summaries, weekly activity visualization, and a simple interface focused on consistency and personal growth.

## Features

- **Dashboard overview** — Summary cards displaying daily completion, best streak, and weekly completion rate.
- **Habit cards** — Displays habits with their names, emojis, completion status, and current streaks.
- **Habit creation interface** — A dedicated input area for entering new habits.
- **Weekly progress visualization** — A visual representation of activity across seven days.
- **Habit filters** — Interface options for viewing all, completed, and pending habits.
- **Responsive layout** — Adapts to desktop, tablet, and mobile screen sizes.
- **Accessible structure** — Uses semantic HTML elements, descriptive labels, and visible keyboard focus styles.

## Technologies Used

- HTML5
- CSS3
- CSS Grid and Flexbox
- CSS Custom Properties
- Google Fonts — Inter

## Project Structure

```text
habitly/
│
├── assets/
│   ├── icons/
│   └── images/
│
├── css/
│   ├── base/
│   │   ├── variables.css
│   │   ├── reset.css
│   │   └── global.css
│   │
│   ├── components/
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
│   │   └── quote.js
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
│   │   └── streak.js
│   │
│   └── app.js
│
├── .gitignore
├── index.html
└── README.md

```

## Getting Started

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/sushantshinde7/habitly.git
   ```

2. Navigate to the project directory:

   ```bash
   cd habitly
   ```

3. Open the project in Visual Studio Code.

4. Launch `index.html` using the Live Server extension, or open the file directly in a browser.

No package installation or build process is required.

## Implementation Notes

- The application currently uses static sample data to demonstrate the dashboard layout and habit-tracking interface.
- Styling is organized into separate files for design variables, base styles, layout, components, and responsive rules.
- The main stylesheet imports the individual CSS files through `css/style.css`.
- The layout uses CSS Grid and Flexbox to maintain consistency across different screen sizes.
- Google Fonts provides the Inter typeface.

## Planned Improvements

- Add, edit, and delete habits.
- Implement habit completion and streak tracking.
- Calculate dashboard statistics dynamically.
- Add functional habit filters.
- Introduce persistent storage for habit data.
- Implement light and dark themes.
- Make weekly progress visualization dynamic.

## License

This project is available for personal learning and development purposes.
