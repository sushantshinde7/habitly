# Habitly — Development Guide

This document describes the project structure, styling architecture, development workflow, and conventions used to maintain Habitly.

## 1. Development Setup

### Prerequisites

- A modern web browser
- Visual Studio Code or another code editor
- Live Server extension (recommended)

### Run the Application

1. Open the Habitly project folder in your code editor.
2. Open `index.html`.
3. Start Live Server, or open `index.html` directly in a browser.

Habitly currently uses plain HTML and CSS. No package manager, build tool, or dependency installation is required.

## 2. Project Structure

```text
habitly/
│
├── assets/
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
├── .gitignore
├── index.html
└── README.md
```

### Directory Responsibilities

| File or directory | Responsibility |
|---|---|
| `index.html` | Application markup and page structure |
| `assets/` | Images, icons, and other static assets |
| `css/base/` | Design tokens, reset rules, and global styles |
| `css/components/` | Layout and reusable interface component styles |
| `css/responsive.css` | Responsive adjustments and reduced-motion preferences |
| `css/style.css` | Main stylesheet and CSS import entry point |
| `docs/` | Project development documentation |
| `README.md` | Project overview and setup instructions |

## 3. CSS Architecture

Styles are separated by responsibility to keep the code organized, reusable, and easier to maintain.

### `base/variables.css`

Contains shared CSS custom properties used throughout the application.

These include:

- Brand and accent colors
- Background and surface colors
- Primary and secondary text colors
- Borders and shadows
- Typography
- Spacing scale
- Container dimensions
- Border radii
- Transition durations

When changing the application's visual theme, update the relevant variables here instead of introducing unnecessary hardcoded values.

### `base/reset.css`

Provides a consistent starting point by resetting default browser margins and padding and applying `box-sizing: border-box`.

### `base/global.css`

Contains application-wide styles, including:

- Base typography and body styling
- Default button and link behavior
- Keyboard focus-visible styling
- Text selection styling
- Screen-reader-only utility class

### `components/layout.css`

Controls the main application layout:

- Content container
- Application header
- Header content alignment
- Main content area
- Footer layout

### `components/components.css`

Contains the styling for individual interface sections and reusable components, including:

- Brand and header controls
- Welcome section
- Statistics cards
- Habit creation interface
- Weekly progress chart
- Habit filters
- Habit cards
- Footer content

### `responsive.css`

Contains media queries for smaller screens and accessibility preferences such as reduced motion.

### `style.css`

Acts as the main stylesheet. It imports the other CSS files in the following order:

1. Design variables
2. CSS reset
3. Global styles
4. Layout styles
5. Component styles
6. Responsive styles

The HTML document only needs to reference this entry point:

```html
<link rel="stylesheet" href="css/style.css" />
```

## 4. Styling Conventions

Follow these conventions when modifying the interface:

- Reuse existing CSS custom properties for colors, spacing, typography, shadows, and radii.
- Keep global styles separate from component-specific styles.
- Use descriptive class names that communicate the purpose of an element.
- Prefer CSS Grid and Flexbox for layout rather than unnecessary positioning.
- Avoid duplicating existing declarations or introducing conflicting overrides.
- Keep responsive adjustments in `responsive.css` where practical.
- Avoid inline styles for new component styling.
- Maintain consistent spacing, alignment, and visual hierarchy.

## 5. Responsive Design

The interface uses a responsive layout to accommodate desktop, tablet, and mobile viewports.

The current stylesheet includes breakpoint adjustments at:

| Breakpoint | Purpose |
|---|---|
| `768px` | Tablet and smaller layouts |
| `480px` | Mobile layout adjustments |
| `360px` | Narrow mobile screens |

These breakpoints are implemented using `max-width` media queries.

### Responsive Testing

Use browser developer tools to test the application at representative viewport widths:

- **360px:** Narrow mobile
- **480px:** Standard mobile
- **768px:** Tablet
- **1280px:** Desktop

Check the following:

- No horizontal page overflow.
- Header content remains aligned and readable.
- Statistics cards fit within the available width.
- Habit cards adapt to the available space.
- Chart labels and bars remain visible.
- Footer content does not overflow.

Also test intermediate widths when modifying layout rules, particularly around existing breakpoints.

## 6. Accessibility Guidelines

Maintain accessibility when adding or modifying interface elements.

- Use semantic HTML elements such as `header`, `main`, `section`, `article`, and `footer`.
- Associate form labels with their corresponding inputs.
- Provide accessible names for interactive controls.
- Use appropriate heading levels to preserve document hierarchy.
- Keep keyboard focus indicators visible.
- Use `aria-hidden="true"` for decorative elements when appropriate.
- Provide meaningful alternative text or accessible descriptions for informative visual content.
- Respect the user's reduced-motion preference.

## 7. Current Implementation

The current application is a static dashboard interface containing:

- Habit summary statistics
- Sample habit cards and streak information
- Habit creation interface
- Weekly progress visualization
- Habit filter controls
- Theme toggle interface

The displayed values and habit information are currently hardcoded in HTML.

Interactive functionality, dynamic calculations, and data persistence are not yet implemented.

## 8. Future Development

Potential areas for extending the application include:

- JavaScript-based habit management.
- Dynamic completion status and streak calculations.
- Automatic dashboard statistics.
- Functional habit filtering.
- Local storage for persistent habit data.
- Light and dark theme switching.
- Dynamic weekly progress visualization.

New functionality should be integrated without compromising the existing layout, accessibility, or responsive behavior.

## 9. Maintenance

Before considering a UI or styling change complete:

1. Check the affected component at desktop and mobile widths.
2. Verify that existing layout behavior has not regressed.
3. Check for horizontal overflow.
4. Test keyboard focus where interactive elements are involved.
5. Check the browser console for errors.
6. Remove obsolete or duplicate CSS declarations.

Keep changes focused and preserve the existing separation of responsibilities across the project files.