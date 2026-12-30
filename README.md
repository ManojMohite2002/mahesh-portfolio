# Mahesh Mohite • Portfolio

[Live site](https://manojmohite2002.github.io/mahesh-portfolio/) · [Project case studies](https://manojmohite2002.github.io/mahesh-portfolio/#/projects) · [SuiteScript planner](https://manojmohite2002.github.io/mahesh-portfolio/#/lab) · [Journal](https://manojmohite2002.github.io/mahesh-portfolio/#/journal)

A React and TypeScript portfolio for NetSuite integrations, Java projects and AI experiments. The homepage starts with a responsive WebP portrait. The browser downloads the interactive 3D scene when a visitor selects **Explore in 3D**.

## Run locally

Use Node.js 22.12+ or 20.20.2. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/ for development. The production preview runs at http://localhost:4173/. Both commands stop if their assigned port is busy.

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

## Ask Mahesh

The floating guide uses public facts in [knowledge.mjs](src/chat/knowledge.mjs) and site data. Project links, follow-ups and PDF downloads work on static hosting without a backend. Chat state lives in memory until reset or reload.

### Local semantic search

From the repository root after npm ci, run the following commands with Node 22.

```sh
npm ci --prefix tools/ask --ignore-scripts
node tools/ask/start.mjs
```

Open http://127.0.0.1:4191/ and ask “How do staff details stay up to date?” Run `node --test tools/ask/semantic.test.mjs` for the optional model checks. The first start downloads the quantized Xenova/all-MiniLM-L6-v2 model into the ignored tools/ask/models directory. MiniLM compares questions with portfolio examples. For direct questions the first request can also download quantized Xenova/flan-t5-small (about 95 MB) for answer extraction. The client displays a complete source sentence when the extracted phrase identifies one unambiguously. Low-confidence matches return no result. It selects approved text and never generates new biographical claims. Restart after editing the knowledge base.

### Conversation controls

Expand the chat to fill the screen. Try Recruiter for career evidence, Developer for implementation details or Learner for exercises. “Show only NetSuite projects” opens the Enterprise filter. “Switch to dark mode” sets the portfolio theme. Only explicit commands from the visitor can trigger these actions. Models never run actions.

Repository cards fetch public metadata from GitHub when requested and fall back to saved links. Dictation requires a compatible browser and explicit permission. Speech services may process audio externally. Dictated text can be edited before sending. Read-aloud uses the browser's speech synthesizer.

### Optional hosted matching

GitHub Pages serves static files only. To enable remote matching, deploy api/ask.mjs separately on a compatible Node server with src/chat/knowledge.mjs and src/data/site.json. Configure ASK_ORIGIN with the exact frontend origin, ASK_ENDPOINT with the HTTPS chat completions URL, ASK_MODEL and ASK_API_KEY on that server. Set only VITE_ASK_URL to the public handler URL at frontend build time. Visitors must opt in to remote matching. The provider receives the public facts, unmatched question and previous topic ID. Check provider retention, configure a spending cap and enforce rate limits at the gateway before exposing it. The in-process limit of 12 requests per minute is per instance, not a global budget.

## Multilingual Worker

The English, Hindi and Marathi guide works on static hosting. Local models run in the English preview only. Set up Cloudflare Workers AI on a Free account for opt-in streaming answers. From the project root use Wrangler with Node 22. Run `wrangler deploy --dry-run --config worker/wrangler.jsonc` before publishing. Then deploy with the same command without `--dry-run`. The AI and rate-limit bindings require no client API key.

Set the GitHub Actions repository variable VITE_ASK_WORKER to the HTTPS Worker address including /api/ask and run the Portfolio workflow on main. Leave that variable unset to disable cloud answers. The Worker accepts the portfolio origin, limits requests by IP at the edge and sends at most the two previous cloud exchanges with each question. Do not log request bodies. The origin check is not authentication. Verify account plan and daily limits before enabling traffic.

### NetSuite learning sources

The NetSuite tab links to the 35 public lessons in [NetSuite-Learning](https://github.com/ManojMohite2002/NetSuite-Learning). The Worker uses a static snapshot of selected public README prose in worker/notes.json, matched by topic and question terms. This is not live Oracle documentation or access to an ERP account. Refresh the snapshot and local topic summaries when the notes change. Review source material before publishing. Never include account credentials, client records or private scripts.
