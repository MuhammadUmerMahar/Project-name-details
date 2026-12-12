# Medical Appointment Booking

**Medical Appointment Booking** is a React-based healthcare appointment interface branded as CarePoint. It helps patients discover doctors, review specialties, request appointments, manage basic profile details, and submit feedback.

## Project overview

The application includes:
- Doctor search by name, specialty, and location.
- Appointment request forms.
- Patient registration and login interfaces.
- Profile viewing and editing.
- Application-wide notifications.
- Patient review submission.

## Technology stack

- React 18
- Vite 5
- JavaScript (ES modules)
- CSS3
- Redux Toolkit and React Redux (included for state-management exercises)

## Prerequisites

- Node.js 18 or later
- npm (included with Node.js)
- Git

## Setup instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/MuhammadUmerMahar/med_appt.git
   ```

2. Open the project directory:

   ```bash
   cd med_appt
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (normally `http://localhost:5173`) in your browser.

## Production build

Create an optimized production build with:

```bash
npm run build
```

Vite writes the generated frontend assets to the configured build output directory.

## Project structure

- `App.jsx` — main application composition and page-level UI.
- `main.jsx` — React application entry point.
- `Navbar.jsx` — navigation and logout control.
- `FindDoctorSearch.jsx` — doctor search and specialty filters.
- `Sign_Up.jsx` — user registration form.
- `Login.jsx` — user login form.
- `AppointmentForm.jsx` — full appointment form.
- `AppointmentFormIC.jsx` — name and phone-only appointment form.
- `GiveReviews.jsx` — review form and submission state.
- `ProfileCard.jsx` — profile display and editing form.
- `Notification.jsx` — shared notification provider and component.
- `App.css` — application styling.

## Notes

This repository is an educational project. Connect the frontend to a configured backend API before using registration, authentication, or appointment submission with real user data. Never commit real credentials, API secrets, or private patient information.
