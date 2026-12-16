# CampusLink KE — Frontend

Frontend repo for CampusLink KE, a campus social networking app for Kenyan university and college students. Built with React + Vite + Tailwind CSS as part of our Moringa end-of-module project (Dec 14–18, 2026).

## What it does

Students use CampusLink KE to:
- Create a verified student profile (school, course, field, year, skills)
- Post ideas, projects, questions, or study/exchange requests on the home feed
- Find teammates by skill, school, or field of study
- Join school-based and interest-based communities
- Browse verified opportunities (internships, scholarships, hackathons)
- Message other students after connecting

The app currently runs on a mock API (in-memory data), so it works end-to-end without the backend running. Flip one env var when FastAPI is live.

## Getting it running

You need Node 20+ and npm 10+.

```bash
git clone https://github.com/Skysparl/CampusLink-KE-Frontend.git
cd CampusLink-KE-Frontend
npm install
npm run dev