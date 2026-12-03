# TeamAssignment

## Overview
SkillBridge is an app that enables student connection, building a community of students who can exchange their knowledge and help each other develop new skills.


## Setup instructions

### Prerequisites

- Node.js and npm compatible with the project's Vite version
- PostgreSQL running locally
- A `SkillBridge` database with the `users`, `skills`, and `skill_requests` tables
    - This repository does not include a database migration or schema setup script.

### Backend setup

From the `react-team-project/` directory, create `src/backend/.env` with:

```dotenv
DB_PASSWORD=your_postgres_password
JWT_SECRET=replace_with_a_secure_secret
```
For local development, the backend connects to PostgreSQL on `localhost:5432` as the `postgres` user.

### Install Dependencies
```bash
cd react-team-project
npm install
```

### Run App

The backend API and React frontend run in 2 separate terminals:

In first terminal, start the backend:
```bash
cd react-team-project
npm start
```

In second terminal, start the frontend:
```bash
cd react-team-project
npm run dev
```

Proceed to open URL Vite prints in terminal, typically [http://localhost:5173](http://localhost:5173), to view it in your browser.
The page will reload when you make any changes.

### Other available scripts to run for production
```bash
cd react-team-project
npm run build
```

Builds the production frontend into the `dist` folder.
Vite optimizes the frontend assets, must deploy the backend API separately.

## API documentation

## User roles
Guest/Unauthenticated: Can view home page with available posted skills, about page, and login/register pages.<br>
Member: Can view own posted skills, view requests for own skills/requests sent for other skills, share a skill, and find other skills posted.

## Workflows

## AI assistance disclosure