# Mahesh Mohite • Portfolio

Use Node 22.12+ or Node 20.20.2. Run npm ci once, npm run dev for development, npm test for content checks, then npm run build and npm run preview for production testing.

## Editing
- src/main.tsx contains navigation, hash routes, hero and page layouts. Hash routes work on refresh under a GitHub Pages project path.
- src/data/site.json holds page headings and card text. For a project add a card and matching notes entry, then add a category to groups in main.tsx.
- src/content holds numbered Markdown entries in Journal card order, starting at 0. Add the card to site.json as well. Keep drafts outside the project.
- src/components/Scene.tsx builds the interactive character with React Three Fiber. The portrait loads first. WebGL2 is needed only for the 3D view.
- src/styles.css holds the palette, typography, responsive layout and print rules.
- public contains two portraits, the monogram and a separate contact-free PDF. Update the PDF manually when résumé content changes.

## Release
Only put material cleared for publication in this repository. Review all journal drafts, employer descriptions, contact links and PDF before publication. No private contact information or company code is required. Search indexing is discouraged, which does not restrict access.

Pushes to main run tests and build. To publish, enable GitHub Actions under Settings → Pages and run Portfolio manually on main under Actions. A personal Pages website is public. No domain is necessary. Verify the homepage, deep links, mobile navigation, 3D view and PDF after deployment.
