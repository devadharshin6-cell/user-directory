# User Directory

A small vanilla JS app that loads people from the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API and lets you
search them by name.

## Run it

ES modules don't work when you double-click `index.html` (browsers block them
on `file://`). Serve the folder instead:

```bash
npx serve .          # or: python3 -m http.server 8000
```

## Structure

```
index.html      page markup
css/styles.css  all styling
js/api.js       fetch + JSON handling + timeout (export fetchUsers)
js/ui.js        DOM rendering helpers (export renderUsers, showError, ...)
js/main.js      app state and event wiring (imports the two above)
```

## Concepts practised

| Concept | Where |
| --- | --- |
| Promises | `timeout()` and `Promise.race` in `api.js` |
| async/await | `fetchUsers`, `loadUsers` |
| Fetch API | `fetch(API_URL)` in `api.js` |
| JSON handling | `response.json()` then trimming fields |
| try/catch/finally | `loadUsers` in `main.js` |
| Array methods | `map`, `filter`, `sort` |
| ES modules | `import` / `export` across all three JS files |

## Try the error state

Change `API_URL` in `js/api.js` to a wrong address (e.g. add `/nope`) or switch
on "Offline" in browser DevTools > Network, then hit Reload.
