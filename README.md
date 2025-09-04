# Quiz App (React + Vite)

Clean, responsive quiz application built with React, Vite, and TailwindCSS. Supports fetching questions from Open Trivia DB (with graceful fallback to local JSON), score tracking, results summary, difficulty levels, a per-question timer, progress indicators, and persistent high scores.

## Getting started

Requirements: Node 18+

Install dependencies and run locally:

```bash
npm install
npm run dev
```

Build for production and preview:

```bash
npm run build
npm run preview
```

## Features

- One-question-at-a-time flow with 4 options
- Timer per question (30s) with auto-timeout handling
- Progress bar and clear navigation (Previous/Next/Finish)
- Difficulty levels: easy/medium/hard
- Result summary with correct/incorrect indicators
- Persistent high scores via localStorage
- Accessible components with ARIA roles/labels

## Routes

- `/` Home: choose difficulty, start quiz, view recent high scores
- `/quiz` Quiz flow
- `/results` Results summary and restart

## Architecture

- `src/contexts/QuizContext.jsx`: Centralized state using `useReducer` (status, questions, answers, score, difficulty)
- `src/lib/opentdb.js`: Fetches and normalizes questions (API with fallback to `src/data/questions.json`)
- `src/pages/*`: Page-level screens (Home, Quiz, Results, NotFound)
- `src/components/*`: Presentational components (QuestionCard, ProgressBar, Timer, Loader, ErrorState)

State flow: Load questions → inProgress → per-question selection or timeout → Next/Finish → compute score → Results → Restart.

## Design Decisions

- State via `useReducer` in a context: explicit transitions, easy to extend and test
- API-first with local fallback: resilient to offline/network failures
- Presentational vs container split: pages orchestrate, components render
- Accessibility: ARIA roles/live regions for loader, error, progress, timer
- Performance: simple components, memoized high scores map on Home

## Deployment

You can deploy the `dist` folder to Netlify, Vercel, or GitHub Pages. For a quick deploy:

- Netlify: drag-and-drop `dist` or connect repo and set build command `npm run build` and publish directory `quiz-app/dist` (if deploying from monorepo root).
- Vercel: import the project, set build command `npm run build`, output directory `dist`.

## Notes

- Handles offline or API failures by falling back to local JSON.
- Defensive UI against rapid clicks; prevents moving forward without an answer unless timed out.
- Mobile-responsive layout via Tailwind.

