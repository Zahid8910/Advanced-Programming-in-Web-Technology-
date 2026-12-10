# Student Dashboard

A progressive React lab project that builds a Student Dashboard application through three practical labs. Each lab introduces new React concepts and extends the same application, starting with reusable UI components and progressing to state management, interactivity, Context API, and form validation.

## Project Overview

The Student Dashboard provides a simple interface for displaying student information, enrolled courses, academic statistics, and student records.

The project is developed progressively across three labs:

| Lab    | Focus           | Main Concepts                                   |
| ------ | --------------- | ----------------------------------------------- |
| Lab 01 | Foundation UI   | Components, Props, PropTypes, Custom CSS        |
| Lab 02 | State & Effects | useState, useEffect, Search, Filtering, Sorting |
| Lab 03 | Context & Forms | Context API, Form Validation, localStorage      |

## Lab 01: React Components, Props & Custom Styling

Build the static user interface using reusable React components.

**Tasks:**

- Create reusable `StudentCard` components to display student information.
- Build a `CourseTag` component for enrolled course badges.
- Create a reusable `StatBadge` component for academic statistics.
- Implement `DashboardHeader` with a title, tagline, and navigation.
- Use custom CSS and CSS variables for consistent styling.
- Validate component props using PropTypes.
- Render at least four student cards.

**Learning outcomes:** Functional components, JSX, reusable components, props, PropTypes, and CSS design tokens.

## Lab 02: State Management, Side Effects & Interactivity

Extend the Lab 01 application by introducing dynamic data and interactive features.

**Tasks:**

- Simulate an API request using `useEffect` and `setTimeout`.
- Display a loading spinner while student data is being loaded.
- Implement a reusable `SearchBar` to filter students by name or major.
- Add a favorite toggle to student cards and display the total favorites in the header.
- Update the browser document title based on the number of displayed students.
- Create `SortControls` to sort students by name, GPA, or default order.

**Learning outcomes:** State management, side effects, data fetching simulation, filtering, sorting, and lifting state between components.

## Lab 03: Global State with Context & Form Validation

Extend the Lab 02 application with global state management and student registration.

**Tasks:**

- Implement `ThemeContext` with light and dark modes.
- Create `ThemeProvider` and allow users to switch themes.
- Implement `StudentContext` to manage students, search queries, sorting preferences, and favorites.
- Refactor components to use `useContext` instead of prop drilling.
- Build an `AddStudentForm` with fields for name, student ID, major, GPA, and courses.
- Add form validation with inline error messages.
- Add new students dynamically and display a success notification.
- Implement student removal.
- Persist and restore student data using `localStorage`.

**Learning outcomes:** Context API, global state management, form handling, validation, notifications, and browser storage.

## Technologies Used

- Next.js
- React
- JavaScript (JSX)
- CSS
- PropTypes
- React Hooks (`useState`, `useEffect`, `useContext`)
- Context API
- Browser localStorage
- pnpm

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Visual Studio Code (recommended)

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd student-dashboard
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
pnpm build
```

## Project Progress

- [x] Lab 01: React Components, Props & Custom Styling
- [x] Lab 02: State Management, Side Effects & Interactivity
- [x] Lab 03: Global State with Context & Form Validation

## Development Approach

This project follows a progressive development approach. Each lab builds upon the previous implementation rather than creating a separate application.

The same Student Dashboard project will evolve from a static interface into an interactive application with global state management, student registration, validation, and data persistence.

---

**Course:** Advance Web Technology
**Project:** Practical React Lab Series
**Application:** Student Dashboard
