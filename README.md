# React Login Feed

A small React practice app: a demo login screen that leads to a feed of user cards from [JSONPlaceholder](https://jsonplaceholder.typicode.com).

Built in 2018 with Create React App and React 16, then modernized to React 19, Vite 8 and TypeScript.

> The login is a demo. It checks nothing on a server and protects no data. Please do not enter a real password.

## Run it

You need Node.js 26.

```
npm ci
npm run dev
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the tests |
| `npm run typecheck` | Check the types |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the build with the security headers |

## Deploying

The Content Security Policy in `vite.config.js` applies to `npm run preview` only. Your production host must send the same headers.

## Security

See [SECURITY.md](SECURITY.md) to report a problem privately.