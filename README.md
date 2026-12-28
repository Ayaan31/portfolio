# Ayaan Ahmad’s portfolio

A single-page portfolio built with TypeScript and Vite (React). Currently frontend only, but I would like to create a backend for it (for learning purposes). Just need to figure out what it'll do.

## Info

The application livse under `frontend`.

- `frontend/src/portfolio.ts` holds contact links, projects, roles, and skill groups.
- `frontend/src/App.tsx` contains the introduction, education, experience, skills, and contact sections. `frontend/src/Timeline.tsx` renders employment and open-source entries.
- `frontend/src/Header.tsx` handles section navigation. `frontend/src/Projects.tsx` contains the project cards and keyboard-accessible dialogs.
- `frontend/src/index.css` sets the color palette and fonts. `App.css` and `projects.css` cover the responsive layout and motion. Animations respect the visitor’s reduced-motion preference.
- `frontend/public/Ayaan-Ahmad-Resume.pdf` is the public resume with a country-level location and the phone number omitted. Check personal details before replacing it. Files in `public/` ship unchanged.

## Credits

[National Monument, Islamabad, Pakistan by ZILL NIAZI](https://commons.wikimedia.org/wiki/File:National_Monument%2C_Islamabad%2C_Pakistan_by_ZILL_NIAZI.jpg) is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The photo was resized, converted to AVIF at two widths with a JPEG fallback, and displayed with a CSS gradient. The adapted photo is available under the same license. DM Sans and Fraunces are bundled from Fontsource at fixed weights for consistent rendering. The project graphics use HTML, CSS, and inline SVG.

Project references include the [ADS-B detector](https://github.com/Ayaan31/ADS-B_Anomaly_Detector), [PowerToys Screencast Mode pull request](https://github.com/microsoft/PowerToys/pull/44249), and [ArduinoOS](https://github.com/Ayaan31/MyArduinoOS).
