# Lab 10 reference solution

In the React project from Labs 8 and 9, install the dependencies with
`npm install react-router@7 axios`. Keep `VITE_API_URL=https://jsonplaceholder.typicode.com`
in `.env.local`, as in Lab 9.

Copy each file into `src/` with the same name: `main.jsx`, `App.jsx`,
`AuthContext.jsx`, `pages.jsx`, `api.js` and `index.css`. `index.css` is the
same stylesheet as the starter; styling is not part of the lab.

The `README.md` answer for Part 2:

> The dependency array is `[id]` because the effect must run again every time
> the URL segment changes. With `[]` it would run only on the first mount, so
> going from `/users/1` to `/users/2` would keep showing user 1 until a full
> page reload.

`riverside-example/` applies the same ideas to the Riverside FC site, with a
real JWT login against the bundled API.
