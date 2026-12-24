# Ayaan Ahmad’s portfolio

A single-page React 19 portfolio built with TypeScript and Vite. The pages, project details, resume, contact links, and local fonts work without an API, cloud account, or database.

## Local development

Use Node.js 24 or 26 with npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the address Vite prints, normally [localhost:5173](http://localhost:5173). Changes to React components and styles appear through Fast Refresh.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check TypeScript, React hooks, and JavaScript with ESLint |
| `npm test` | Render the app with Vite and Node’s test runner and check navigation, project links, contact information, the PDF, and the proxy route |
| `npm run build` | Type-check the app and build static files in `dist/` |
| `npm run preview` | Serve the latest build locally for inspection |

## Editing the site

- `frontend/src/portfolio.ts` holds contact links, projects, roles, and skill groups.
- `frontend/src/App.tsx` contains the introduction, education, experience, skills, and contact sections. `frontend/src/Timeline.tsx` renders employment and open-source entries.
- `frontend/src/Header.tsx` handles section navigation. `frontend/src/Projects.tsx` contains the project cards and keyboard-accessible dialogs.
- `frontend/src/index.css` sets the color palette and fonts. `App.css` and `projects.css` cover the responsive layout and motion. Animations respect the visitor’s reduced-motion preference.
- `frontend/public/Ayaan-Ahmad-Resume.pdf` is the public resume with a country-level location and the phone number omitted. Check personal details before replacing it. Files in `public/` ship unchanged.

The npm manifest, lockfile, TypeScript, ESLint, and Vite configuration stay at the root so existing commands still work. The application lives under `frontend/`. No other application is required.

## Configuration

Vite reads environment files from `frontend/`. To change the optional development proxy, copy `frontend/.env.example` to `frontend/.env.local`, set `API_PROXY_TARGET`, and restart Vite. The default is `http://localhost:5000`. Requests such as `/api/health` keep their path. The site makes no API requests on its own.

The proxy target is only for the local Vite server. Never put secrets in browser code or in `VITE_*` variables. The production output uses relative asset links so it can be served at the domain root or under a directory. Only the files in `dist/` are needed for static hosting.

The existing GitHub Pages workflow in `.github/workflows/deploy.yml` runs on pushes to `main`. Check the intended publishing destination before pushing. This project does not configure Azure or containers.

## Credits

[National Monument, Islamabad, Pakistan by ZILL NIAZI](https://commons.wikimedia.org/wiki/File:National_Monument%2C_Islamabad%2C_Pakistan_by_ZILL_NIAZI.jpg) is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The photo was resized, converted to AVIF at two widths with a JPEG fallback, and displayed with a CSS gradient. The adapted photo is available under the same license. DM Sans and Fraunces are bundled from Fontsource at fixed weights for consistent rendering. The project graphics use HTML, CSS, and inline SVG.

Project references include the [ADS-B detector](https://github.com/Ayaan31/ADS-B_Anomaly_Detector), [PowerToys Screencast Mode pull request](https://github.com/microsoft/PowerToys/pull/44249), and [ArduinoOS](https://github.com/Ayaan31/MyArduinoOS).
