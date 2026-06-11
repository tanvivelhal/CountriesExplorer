# Countries Explorer

A React app built for the React JS Internship take-home assignment.

Fetches country data from the [REST Countries API](https://restcountries.com/) and lets you browse, search, and filter countries.

## Features

- Fetches all countries on load with loading and error states
- Country cards showing flag, name, capital, population, and region
- Search by country name (real-time)
- Filter by region
- Sort by population (ascending/descending) — bonus feature
- Click a card to open a detail modal with more info (official name, area, languages, currencies)
- Responsive layout — 4 columns on desktop, 2 on tablet, 1 on mobile
- Empty state message when no results match

## Tech Stack

- React 18 with Vite
- Vanilla CSS (no UI libraries)
- REST Countries API (no auth needed)

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Project Structure

```
src/
  components/
    CountryCard.jsx / .css
    CountryModal.jsx / .css
    SearchBar.jsx / .css
    RegionFilter.jsx / .css
    SortControl.jsx / .css
  App.jsx
  App.css
  main.jsx
  index.css
```

## Notes

- The modal closes when clicking the backdrop or pressing Escape
- Search and region filter work together (search is scoped to selected region)
- `useMemo` is used to avoid recomputing the filtered list on every render
