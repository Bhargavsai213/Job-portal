# Job Portal – completed

## Run
Backend (port 8081):
  cd backend
  - keep your application.properties (see application.properties.example: port 8081, ddl-auto=update)
  - mvn spring-boot:run

Frontend (port 5173):
  cd frontend
  npm install
  npm run dev

## Features
- Signup / Login (JWT now carries the role)
- Recruiter: post, edit, delete own jobs, see applicants, shortlist / reject
- Job seeker: search jobs, apply once per job, track status in My Applications
- Role-based access on backend (SecurityConfig) and frontend (RoleRoute)

## Notes
- Log in again after upgrading (old tokens have no role).
- Old jobs without an owner can't be edited; delete them from the DB or re-post.
