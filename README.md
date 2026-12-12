# Habitly - Build Better Habits

Habitly is a responsive habit-tracking web application that helps users
build consistent daily routines, track completions, and monitor their
streaks. It provides a simple dashboard for managing everyday habits and
reviewing daily progress.

**Live Demo:** https://sushantshinde7.github.io/habitly/

## Features

-   **Habit management** - Add and delete habits, with an emoji
    selection for each habit.
-   **Input validation** - Prevents empty habit names and duplicate
    habit entries.
-   **Daily completion tracking** - Mark a habit as complete for the
    current day or undo its completion.
-   **Daily progress summary** - Displays the number of habits
    completed today and updates as habits are changed.
-   **Streak tracking** - Calculates a habit's current streak from its
    completion dates.
-   **Persistent data** - Saves habits and completion dates in the
    browser using `localStorage`, so data remains available after a page
    refresh.
-   **Storage error handling** - Handles unavailable or invalid stored
    data and reports when changes cannot be saved.
-   **Daily quote** - Retrieves a quote from the DummyJSON Quotes API,
    with a loading state and fallback content if the request fails.
-   **Responsive interface** - Adapts the layout for desktop, tablet,
    and mobile screens.
-   **Accessible interactions** - Includes semantic page structure,
    labelled controls, and keyboard-friendly habit entry.

## Technologies Used

-   **HTML5** - Semantic page structure.
-   **CSS3** - Responsive styling, CSS Grid, Flexbox, and custom
    properties.
-   **JavaScript (ES modules)** - Application logic, reusable
    rendering, date utilities, and streak calculations.
-   **Browser `localStorage`** - Client-side habit persistence.
-   **Fetch API and async/await** - Retrieves the daily quote.
-   **DummyJSON Quotes API** - Provides the daily quote.
-   **Google Fonts - Inter** - Interface typography.

## Project Structure

``` text
habitly/
│
├── assets/
│   ├── icons/
│   └── images/
│
├── css/
│   ├── base/
│   │   ├── global.css
│   │   ├── reset.css
│   │   └── variables.css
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

1.  Clone the repository:

    ``` bash
    git clone https://github.com/sushantshinde7/habitly.git
    ```

2.  Navigate to the project directory:

    ``` bash
    cd habitly
    ```

3.  Open the project folder in Visual Studio Code.

4.  Launch `index.html` using the Live Server extension.

No package installation or build step is required.

## How Data Is Stored

Habitly stores habit data in the browser's `localStorage`. Each habit
maintains its identifying information and a list of completion dates.
The application loads saved data when it starts and updates the stored
data when habits are added, completed, or deleted.

Because the data is stored locally in the browser, it is specific to
that browser and device. Clearing the browser's site data will remove
the saved habits.

## API

The daily quote is retrieved from the [DummyJSON Quotes
API](https://dummyjson.com/quotes/random). If the request fails or the
service is unavailable, Habitly displays a fallback quote.

## License

This project is available for personal learning and development
purposes.
