# Taskly

A React-based todo app for organizing tasks from a simple dashboard. Create and manage todos, set priorities and due dates, and sign in or create an account.

[Live Demo](link)

## Visual Preview

| Desktop | Mobile |
| --- | --- |
| [Add desktop screenshot here] | [Add mobile screenshot here] |

**Demo GIF:** [Add a short UI demo here]

## Tech Stack

**Framework and language**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)

**UI and icons**

![CSS](https://img.shields.io/badge/Styling-CSS-1572B6?logo=css3&logoColor=white)
![React Icons](https://img.shields.io/badge/Icons-React_Icons-e91e63)

**Build and code quality**

![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/Linting-ESLint-4B32C3?logo=eslint&logoColor=white)

- **State:** React hooks (`useState`, `useEffect`)
- **Routing:** No routing library configured; the app switches views using React state.
- **Testing:** No test script or test framework is currently configured.

## Features

- Login and signup screens connected to the backend API
- Password visibility toggle on the login screen
- Dashboard navigation with a sidebar
- Add tasks with a title, caption, category, priority, and due date
- Edit and delete tasks from the dashboard
- Toggle a task's completion state
- Save task data and login state in browser `localStorage`
- Responsive styles for the authentication layout

## Project Structure

```text
frontend/
├── index.html                 # Vite HTML entry point
├── package.json               # Dependencies and npm scripts
├── package-lock.json          # Locked npm dependency versions
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint configuration
└── src/
    ├── api/                   # Backend API URL and request helpers
    ├── assets/                # Images and logo
    ├── component/             # Dashboard, sidebar, task list, and modal
    ├── pages/                 # Login and signup pages
    ├── styles/                # Page and component stylesheets
    ├── App.jsx                # App navigation and authentication state
    ├── App.css                # App layout styles
    ├── index.css              # Global styles
    └── main.jsx               # React application entry point

```

## Getting Started

### Prerequisites

- Node.js `20.19+` or `22.12+`
- npm

### Installation

```bash
git clone <repository-url>
cd <repository-folder>/frontend
npm ci
```

If `npm ci` cannot run because the lockfile is missing, use `npm install`.

### Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Use your deployed backend URL when hosting the frontend. Don’t put secrets in `VITE_` variables because they are available to browser code. Restart the Vite server after changing `.env`.

### Run Locally

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Automated tests are not currently configured in this frontend.

## Backend Requirements

The frontend expects these backend endpoints:

- `POST /signup` — create an account
- `POST /login` — authenticate an account
- `POST /todos` — create a todo

The backend must be running and reachable at `VITE_BACKEND_URL`. For deployment, configure the backend to allow requests from the frontend’s origin.

## Deployment

Deploy the `frontend/` directory using a static hosting provider such as Vercel or Netlify:

1. Set the project root to `frontend`.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Add `VITE_BACKEND_URL` to the host’s environment variables.
5. Redeploy after changing environment variables.

The backend must also be deployed and reachable from users’ browsers.

## Contributing

1. Fork the repository and create a feature branch.
2. Install dependencies with `npm ci`.
3. Make your changes and run `npm run lint` and `npm run build`.
4. Open a pull request with a concise description of your changes.

## License

No license is currently specified. Add a `LICENSE` file before selecting a license such as MIT.