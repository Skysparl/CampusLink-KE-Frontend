# CampusLink KE — Frontend

Frontend repo for CampusLink KE, a campus social networking app for Kenyan university and college students. Built with React + Vite + Tailwind CSS.

## What it does

Students use CampusLink KE to:
- Create a verified student profile (school, course, field, year, skills)
- Post ideas, projects, questions, or study/exchange requests on the home feed
- Find teammates by skill, school, or field of study
- Join school-based and interest-based communities
- Browse verified opportunities (internships, scholarships, hackathons)
- Message other students after connecting

The app runs on a mock API (in-memory data), so it works end-to-end without the backend running. Flip one env var when FastAPI is live.

## Getting it running

You need Node 20+ and npm 10+.

```bash
git clone https://github.com/Skysparl/CampusLink-KE-Frontend.git
cd CampusLink-KE-Frontend
npm install
npm run dev

## Design

Figma mockups and design tokens:
https://www.figma.com/design/bsoGtii3eqrus2Yq0ZNk34/Untitled?node-id=0-1&t=CfvzlyR1QIWMXn1q-1
The app implements the palette and layout from this file — navy `#154354` primary, terracotta `#dc6a24` accent, mobile-first with bottom navigation.

Frames:
- Design Tokens — colour swatches + typography
- Login — email + password + Google/GitHub social buttons
- Home Feed — composer with 4 post types + sample post cards
