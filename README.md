# Student Result Dashboard (React)

A small React app that shows a list of students and whether they passed or failed.
Started as Assignment 1, extended in Assignment 2 with Hooks, a custom hook,
all four styling approaches, and Bootstrap.

## How to run

```
npm install
npm start
```

Then open http://localhost:3000

## Project structure

```
src/
  components/
    Header.js               -> reusable header, props + inline style + bootstrap
    StudentList.js           -> loops over students with .map(), bootstrap row/col
    StudentCard.js            -> ternary + && + CSS module + inline style
    StudentCard.module.css   -> CSS Modules styling for StudentCard
    Footer.js
    SearchBar.js              -> controlled input, bootstrap form-control
    ThemeButton.js            -> styled-components button
  hooks/
    useDarkMode.js             -> custom hook (uses useState + useEffect)
  data/
    students.js                -> dummy student data
  App.js                        -> main component, brings everything together
  App.css                       -> plain CSS stylesheet
  index.css                     -> plain CSS stylesheet (dark mode rules)
```

## Assignment 1 requirements

- **Reusable Components** - Header, Footer, StudentCard, StudentList, SearchBar, ThemeButton.
- **Props** - App passes data down to StudentList -> StudentCard, and to Header/Footer.
- **Ternary Operator** - Pass/Fail status in StudentCard, summary message in App.
- **&& Operator** - Topper badge, failed-students warning, empty search results message.
- **.map()** - StudentList renders a StudentCard for every student in the array.

## Assignment 2 requirements

- **Hooks** - `useState` (search term, and inside the custom hook) and `useEffect`
  (updates the document title, and toggles the dark-mode class) are both used.
- **Custom Hook** - `useDarkMode.js` wraps the dark/light mode logic so App.js
  doesn't need to manage it directly.
- **Four styling approaches:**
  - Inline styling - `titleStyle` in Header.js, `topperStyle` in StudentCard.js
  - CSS Stylesheet - App.css and index.css
  - CSS Modules - StudentCard.module.css (imported as `styles` in StudentCard.js)
  - Styled Components - ThemeButton.js
- **Bootstrap** - installed via npm and imported in index.js. Used for the
  container/row/col grid, cards, form input, buttons, and text utility classes,
  which also makes the layout responsive on smaller screens.
