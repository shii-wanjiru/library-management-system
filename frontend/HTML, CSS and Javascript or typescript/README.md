# F1 - Catalog UI (Frontend)

**Owner:** shii-wanjiru
**Sub-team:** F1 - Browse and search books

## What I built
- index.html - Library catalog page
- style.css - Styling
- script.js - Fetches books, search filter, render

Features:
- Lists books from API
- Search by title / author / ISBN
- Shows loading, empty, and error states

## How to run
1. Open index.html with Live Server in VS Code
2. Or open index.html directly in browser

## API Base URL
- Mock (Prism): http://localhost:4010
- Local fallback: If mock is not running, app uses SAMPLE_BOOKS in script.js

## Known Blocker
npx @stoplight/prism-cli is currently blocked by npm with ECOMPROMISED - npm refuses to install Prism because one of its dependencies is compromised.

Workaround used: Local mock fallback in script.js so the UI can still be demonstrated. When Prism / real backend is available, the app will use fetch(`${baseUrl}/books`) automatically.

## To switch to real backend
Change getBaseUrl() in script.js to the real API URL, e.g. http://localhost:3000/v1