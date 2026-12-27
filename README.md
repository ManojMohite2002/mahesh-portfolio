# Mahesh Mohite • Portfolio

[Live site](https://manojmohite2002.github.io/mahesh-portfolio/) · [Project case studies](https://manojmohite2002.github.io/mahesh-portfolio/#/projects) · [SuiteScript planner](https://manojmohite2002.github.io/mahesh-portfolio/#/lab) · [Journal](https://manojmohite2002.github.io/mahesh-portfolio/#/journal)

A React and TypeScript portfolio for NetSuite integrations, Java projects and AI experiments. The homepage starts with a responsive WebP portrait. The browser downloads the interactive 3D scene when a visitor selects **Explore in 3D**.

## Run locally

Use Node.js 22.12+ or 20.20.2. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Stop the development server before checking the production build.

```sh
npm test
npm run build
npm run preview
```

## Where to edit

| Change | Source |
| --- | --- |
| Navigation, hash routes and keyboard focus | [Application shell](src/main.tsx) |
| Homepage, projects and case studies | [Home](src/components/Home.tsx) · [Projects](src/components/Projects.tsx) · [Site data](src/data/site.json) |
| NetSuite lessons and batch calculator | [Lab](src/components/Lab.tsx) · [Lesson data](src/data/lessons.json) |
| Journal entries | [Markdown](src/content/) · [Journal](src/components/Journal.tsx) |
| Portrait and optional WebGL2 scene | [Public assets](public/) · [Scene](src/components/Scene.tsx) |
| Palette, responsive styles and printing | [Shared CSS](src/styles.css) · [Page styles](src/components/) |

Keep project cards and notes in matching order. Journal filenames start at 0 and follow the entry order in the site data. Append new items to preserve existing numeric links.

## Before release

- Refresh a project detail link and a journal entry under the GitHub Pages project path.
- On a narrow screen, open the menu, press Tab to reach Home and Escape to return focus to the menu button.
- In the lab, start with 500 units and reserve 50. Change the cost from 10 to 50 and check that capacity falls from 45 records to 9.
- Check both portrait themes, the 3D toggle and the separate contact-free résumé PDF. Update the PDF manually when résumé details change.

## Release
Only put material cleared for publication in this repository. Review all journal drafts, employer descriptions, contact links and PDF before publication. No private contact information or company code is required. Search indexing is discouraged, which does not restrict access.

Pushes to main run tests and build. To publish, enable GitHub Actions under Settings → Pages and run Portfolio manually on main under Actions. A personal Pages website is public. No domain is necessary. Verify the homepage, deep links, mobile navigation, 3D view and PDF after deployment.
