# Placement Management System

A React-based placement management portal for students, recruiters, colleges, placement officers, administrators, and general users. The frontend provides role-specific dashboards, profile and settings screens, placement activity pages, and CRUD interfaces for core placement records.

## Features

### Authentication and roles
- Login and registration for supported user roles
- Role-based navigation after login
- Session details stored in browser `localStorage`
- Supported roles:
  - `ADMIN`
  - `STUDENT`
  - `RECRUITER`
  - `COLLEGE`
  - `PLACEMENT`
  - `USER`

### Student portal
- Create and update student profile details
- Browse available placement drives
- Apply for placement opportunities
- Track applied, approved, pending, and rejected applications
- Manage profile, password, settings, certificates, activity logs, and success stories

### Administrative portal
- Dashboard with statistics and system analytics
- Manage users, students, colleges, placements, certificates, recruiters, and administrators
- Create, view, update, search, and delete records

### Recruiter portal
- Recruiter dashboard and profile management
- Manage placement drives and placement reports
- Maintain recruiter details

### College and placement portals
- College dashboard for student and placement coordination
- Training programs for college users
- Placement officer dashboard
- Upcoming events, gallery, contact information, and placement office details

### Public and shared pages
- About the placement department
- Mission, vision, objectives, process, statistics, and team information
- Training programs
- Success stories
- Gallery
- Upcoming events
- Contact and FAQ information

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Axios
- Framer Motion
- Recharts
- React Icons
- ESLint

## Project Structure

```text
src/
├── App.jsx                 # Application entry component
├── main.jsx                # React DOM and router bootstrap
├── routes/
│   └── AppRoutes.jsx       # Application route definitions
├── layouts/                # Role-specific page layouts
├── components/
│   ├── Navbar/             # Role-specific navigation bars
│   ├── Sidebar/            # Role-specific sidebars
│   ├── Footer/
│   └── Common/
├── pages/
│   ├── Admin/
│   ├── Student/
│   ├── Recruiters/
│   ├── College/
│   ├── Placement/
│   ├── User/
│   ├── Login/
│   ├── Register/
│   └── shared informational pages
├── services/               # Axios API integrations
└── styles/                 # Shared global styles and variables
```

## Routes

| Area | Routes |
| --- | --- |
| Authentication | `/`, `/login`, `/register` |
| Admin | `/dashboard`, `/admin-dashboard`, `/admin`, `/users`, `/students`, `/colleges`, `/placements`, `/certificates`, `/recruiters` |
| Admin account | `/admin-profile`, `/admin-change-password`, `/admin-settings` |
| Student | `/student-dashboard`, `/student-profile`, `/student-placements`, `/student-certificates`, `/student-change-password`, `/student-settings`, `/activity-log`, `/success-stories` |
| Recruiter | `/recruiter-dashboard`, `/recruiter-profile`, `/recruiter-change-password`, `/recruiter-settings`, `/placement-drives`, `/placement-reports` |
| College | `/college-dashboard`, `/college-profile`, `/college-change-password`, `/college-settings`, `/training-programs` |
| Placement | `/placement-dashboard`, `/placement-profile`, `/placement-change-password`, `/placement-settings`, `/upcoming-events`, `/gallery`, `/contact-placement` |
| User | `/user-dashboard`, `/user-profile`, `/user-change-password`, `/user-settings`, `/about-placement` |

## Backend Requirement

This is a frontend application and expects a backend running on:

```text
http://localhost:8080
```

The Axios service modules call REST endpoints under the following resource paths:

| Resource | Base URL |
| --- | --- |
| Authentication | `/login`, `/register` |
| Admin | `/admin` |
| User | `/user` |
| Student | `/student` |
| Recruiter | `/recruiter` |
| College | `/college` |
| Placement | `/placement` |
| Certificate | `/certificate` |
| Application | `/application` |

Standard CRUD operations are expected at paths such as:

```text
GET    /<resource>/all
GET    /<resource>/<id>
POST   /<resource>/save
PUT    /<resource>/update/<id>
DELETE /<resource>/delete/<id>
```

Student applications also use:

```text
GET /application/student/<usn>
PUT /application/status/<id>?status=<status>
```

The login API should accept `role`, `username`, and `password`, and return `success`, `message`, `role`, and `userId` fields. The registration API should accept `name`, `username`, `email`, `password`, `role`, `designation`, and `status`.

Configure CORS on the backend to allow the Vite development origin (normally `http://localhost:5173`).

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A running backend API on port `8080`

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

### Build for production

```bash
npm run build
```

The production build is generated in `dist/`.

### Preview the production build

```bash
npm run preview
```

### Run lint checks

```bash
npm run lint
```

## Backend URL Configuration

The API base URL is currently hardcoded in files under `src/services/`. To change the backend address, update the service constants from `http://localhost:8080` to the appropriate API URL.

For a deployable setup, configure the API base URL using the `VITE_API_BASE_URL` environment variable. Copy `.env.example` to `.env` and update the value:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Notes

- This repository is the frontend implementation. It does not include the Spring Boot or other backend source code.
- User session state is kept in `localStorage` under the `user` key.
- Some informational and dashboard views currently contain static or sample content.
- Route layouts are role-oriented, but route protection and server-side authorization should be implemented before production deployment.
