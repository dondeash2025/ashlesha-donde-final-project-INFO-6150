
# PawMatch - Pet Adoption SPA


## Live Website

The production version of PawMatch is deployed using GitHub Pages.

Live Website:
https://dondeash2025.github.io/ashlesha-donde-final-project-INFO-6150/

GitHub Repository:
https://github.com/dondeash2025/ashlesha-donde-final-project-INFO-6150

The website is built using Vite and deployed automatically
through GitHub Actions. The deployed application matches
the submitted project source code.


## Project Overview

PawMatch is a responsive pet adoption website built using React
and Vite. The application allows users to explore available pets,
search and filter pets, view their details, select a companion,
and complete a sample adoption application.

The website uses hash-based deeplinking to navigate between
different pages without reloading the entire application.

## Pages

- Home (#home): Introduction to PawMatch and the currently
  selected companion.
- Explore Pets (#pets): Browse, search, filter, and select pets.
- Adoption (#adoption): Complete an adoption application and
  view submitted information.
- FAQ (#faq): Frequently asked questions about pet adoption.

## Hash-Based Deeplinking

The application uses window.location.hash to determine which
page should be displayed.

A hashchange event listener updates the current page whenever
the URL hash changes. The listener is removed through the
useEffect cleanup function.

The application supports:

- Direct navigation using hash URLs.
- Browser Back and Forward navigation.
- Refreshing individual pages.
- Default Home page for unknown hashes.
- Conditional rendering of page components.

No external routing library is used.

## Optional Features Implemented

### 1. Skiplink
Allows keyboard users to skip navigation and move directly
to the main content without changing the current hash route.

### 2. Hamburger Menu
A collapsible navigation menu is available on smaller screens.

### 3. Adaptive Navigation Menu
The navigation adapts to desktop and mobile screen sizes.

### 4. Modal Dialog
Users can view additional pet information through a native
HTML dialog on the Explore Pets page.

### 5. Vertical Form Layout
The adoption application uses a vertical form layout with
clearly associated labels and input fields.

### 6. JavaScript Form Validation
The adoption form validates user input and displays relevant
error messages before accepting the application.

### 7. Collected Data Display
Submitted application information is displayed on the Adoption
page and remains available during navigation until the page
is refreshed.

### 8. Sticky Navigation
The header remains visible while users scroll through the
website.

### 9. Alternating Rows
The submitted application summary uses CSS nth-child selectors
to display alternating row background colors.

### 10. Responsive Layout
The website adapts to different screen sizes using CSS
media queries and flexible layouts.

### 11. Filtering
Users can filter available pets by animal type on the
Explore Pets page.

### 12. Searching
Users can search for pets by name or breed.

### 13. Accordion
The FAQ page contains five expandable questions using
accessible buttons and ARIA attributes.

## Accessibility

The application includes:

- Semantic HTML elements.
- Keyboard-accessible navigation.
- Visible keyboard focus indicators.
- Alternative text for pet photographs.
- Associated form labels.
- Accessible form validation messages.
- ARIA attributes for interactive components.
- Native HTML dialog elements.
- Responsive layouts.

## Technologies Used

- React
- Vite
- JavaScript
- JSX
- HTML5
- CSS3

No external CSS frameworks or routing libraries are used.

## Running the Application

Install the required dependencies:

    npm install

Start the development server:

    npm run dev

Create the production build:

    npm run build

Serve the production build:

    npx serve dist

## Image Sources

All pet photographs are sourced from Pexels and have been
resized to improve loading performance.

Image sources and licensing information are documented
in licenses.txt.

## Note

PawMatch is an educational project. Adoption applications
are for demonstration purposes only. Submitted information
is stored temporarily in React state and is not sent to
an external server or adoption agency.
