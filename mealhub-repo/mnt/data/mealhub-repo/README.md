# MealHub Recipes

A repo-ready React + Vite + Bootstrap recipe app that uses the free [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- Account setup with sign up, login, logout, and persistent profile data in localStorage
- Search recipes by topic/name
- Browse organized ingredient lists for each recipe
- Save recipes to a personal collection
- Rate recipes from 1 to 5 stars
- Responsive Bootstrap UI

## Tech Stack

- React
- Vite
- Bootstrap 5
- React Router
- TheMealDB API
- localStorage for persistence

## Getting Started

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Project Structure

```text
src/
  components/
  context/
  pages/
  utils/
```

## Notes

This version uses front-end localStorage for account setup, saved recipes, and ratings so it works without a backend.
