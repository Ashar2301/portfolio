# Interactive 3D Portfolio

A browser-based portfolio built with Three.js. The scene includes interactive sports environments, loaded 3D models, textures, and sound.

## Requirements

- Node.js and npm

## Getting started

```sh
npm install
npm run dev
```

The development server opens the site in a browser and uses port `8080` when available. If that port is occupied, it selects another available port.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run deploy` | Deploy to Vercel using `vercel --prod` |

## Project structure

- `src/` contains the application entry point, styles, and HTML template.
- `static/` contains the models, textures, fonts, and sounds used by the scene. These files are copied into the production build and are also served during development.
- `bundler/` contains the Webpack development and production configuration.

Keep `static/` available when developing or building: the application requests its assets by URL at runtime. Generated output in `dist/` and installed dependencies in `node_modules/` are not source files and are ignored by Git.

## Asset credits

Some third-party model directories include their own `license.txt` files. Review those licenses before redistributing or modifying the corresponding assets.
