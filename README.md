# FitTrack – Fitness & Workout Planner

**Course:** SW 302 – User Interface Development  
**Phase:** 3 – Core React Components  
**Semester:** Fall 2026  
**Git branch:** `Phase-3`

## Project Overview

FitTrack is a frontend fitness application that helps users explore exercises, organize weekly workout routines and view their fitness progress. Phase 3 builds on the HTML and Tailwind CSS prototype from Phase 2 by introducing React components, client-side routing and basic user interactions while retaining the original design and exercise images.

## Team and Task Distribution

The following table describes the planned responsibilities. Individual contributions should be verified against the Git commit history.

| Team member | Assigned pages | Components and additional responsibilities |
| --- | --- | --- |
| Ammar Yasser (Person 1) | Dashboard, Login, Register | `StatCard.jsx`, `Input.jsx`, React setup, routing and package configuration |
| Mohamed Eslam (Person 2) | Landing, Routine Builder, Profile | `Navbar.jsx`, `Button.jsx`, mobile navigation and theme switching |
| Yousry Khaled (Person 3) | Exercise Library, Exercise Details, Workout History | `ExerciseCard.jsx`, `exercises.js`, shared React styling and documentation |

All members are responsible for reviewing their own pages, coordinating shared components and testing the integrated application.

## Technologies

- React and JSX
- React Router DOM
- HTML5, CSS and locally installed Tailwind CSS (no CDN)
- JavaScript, React hooks and props
- Vite and npm
- Git and GitHub

## Pages and Features

| Page | Route | Features |
| --- | --- | --- |
| Landing | `/` | Introduction and navigation |
| Login | `/login` | Controlled form and demo sign-in navigation |
| Register | `/register` | Required fields, password confirmation and basic validation |
| Dashboard | `/dashboard` | Reusable statistics cards, weekly bar chart and muscle-group donut chart with sample data |
| Routine Builder | `/routine` | Select workout day, add and remove exercises, configure sets, reps and rest duration |
| Profile | `/profile` | Edit basic profile information |
| Exercise Library | `/exercises` | Search and filter by muscle group, equipment and difficulty |
| Exercise Details | `/exercises/:id` | Exercise image, instructions, safety tips, suggested sets and reps, link to Routine Builder |
| Workout History | `/history` | Sample workout history and summary statistics |

Shared features include light/dark mode, theme preference storage, responsive layouts and mobile navigation.

## Phase 3 Changes

- Migrated all nine page views from static HTML to React JSX.
- Introduced reusable `Navbar`, `Button`, `Input`, `StatCard` and `ExerciseCard` components.
- Added client-side navigation using React Router.
- Added basic state management for forms, filters, routines, profile editing and theme switching.
- Kept the original Phase 2 HTML pages, exercise images and Tailwind styles alongside the React implementation.

## Project Structure

Current local layout, with frontend files in the project root:

```text
FitTrack_Phase3/
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── ExerciseCard.jsx
│   │   ├── Input.jsx
│   │   ├── Navbar.jsx
│   │   └── StatCard.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── ExerciseDetails.jsx
│   │   ├── ExerciseLibrary.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Profile.jsx
│   │   ├── Register.jsx
│   │   ├── RoutineBuilder.jsx
│   │   └── WorkoutHistory.jsx
│   ├── data/
│   │   └── exercises.js
│   ├── App.jsx
│   └── main.jsx
├── images/
├── index.html
├── package.json
├── vite.config.js
├── input_1.css, input_2.css, input_3.css
├── output_1.css, output_2.css, output_3.css
├── light_1.css, light_2.css, light_3.css
├── phase2_extra.css
├── react.css
├── original Phase 2 HTML pages
└── README.md
```

For the course repository, the prescribed organization is `frontend/`, `backend/`, `docs/`, `tests/` and `deployment/`, with this README at the repository root. If frontend files are placed inside `frontend/`, run the commands below from that folder instead.

## Getting Started

### Prerequisites

Install a supported Node.js LTS release with npm. Open the folder containing `package.json` in VS Code.

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Keep the terminal open while using the development server. Use `Ctrl+C` to stop it.

If PowerShell blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev`, or use Command Prompt.

The original compiled CSS files are included. To regenerate them, use the following if the `css` script is configured in `package.json`:

```bash
npm run css
```

### Production build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`. Production hosting should support SPA routing fallback.

## Documentation

- [Phase 2 design and project documents](docs/) – keep the original wireframes, mockups and design documentation here.
- [Manual testing checklist](tests/manual-checklist.md) – available in the integrated project archive; include it when organizing the repository.
- [Backend notes](backend/README.md) and [deployment notes](deployment/README.md) – include these folders when preparing the required repository layout.

## Testing Checklist

- [ ] Install dependencies and start Vite without errors.
- [ ] Check navigation between the nine pages and exercise detail links.
- [ ] Test login form, registration validation and mismatched passwords.
- [ ] Check both dashboard charts.
- [ ] Test exercise search, filters and empty results.
- [ ] Test adding and removing routine exercises and editing profile information.
- [ ] Check theme switching and theme preference after refreshing.
- [ ] Test mobile navigation, responsive layouts and keyboard accessibility.
- [ ] Run the production build successfully.

Mark these checks only after testing the actual merged version. This README does not certify that the current local or GitHub version has passed them.

## Current Scope and Limitations

Phase 3 focuses on React components, navigation, basic state and responsiveness. Authentication is a frontend demonstration, not secure account authentication. The dashboard and workout history use sample data. Routine and profile changes are held in React state and reset on refresh; theme preference is stored in localStorage.

API integration, persistent workout data, complete CRUD, live workout tracking, rest timer and history export remain future work. No backend service is needed to run this Phase 3 frontend.

## Git Workflow

The team uses a single GitHub repository. Phase 2 remains on `Phase-2`, while Phase 3 work is integrated on `Phase-3`. Each member should commit their own changes with descriptive messages. Do not commit `node_modules/` or generated `dist/` files. Coordinate edits to shared files before merging or pushing changes.
