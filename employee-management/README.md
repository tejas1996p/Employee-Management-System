# NeoWork - Employee Management System

A modern Employee Management System built with Angular featuring a clean, professional design with mint green and cyan color palette.

## Features

- **Dashboard** - View employee statistics, department overview
- **Employee Management** - Add, edit, delete employees
- **Search & Filter** - Search by name/email, filter by department
- **Authentication** - Login system with session management
- **Responsive Design** - Works on desktop and mobile

## Tech Stack

- Angular 19
- TypeScript
- SCSS
- Angular Signals for state management

## Getting Started

### Installation

```bash
cd employee-management
npm install
```

### Development Server

```bash
ng serve
```

Open `http://localhost:4200/` in your browser.

### Build

```bash
ng build
```

## Login Credentials

**Demo Account:**
- **Email:** admin@neowork.com
- **Password:** admin123

## Project Structure

```
src/app/
├── components/
│   ├── dashboard/       # Dashboard with stats
│   ├── employee-list/   # Employee table
│   ├── employee-form/   # Add/Edit modal
│   └── login/           # Login page
├── services/
│   ├── auth.service.ts  # Authentication
│   └── employee.service.ts  # Employee data
├── models/
│   └── employee.model.ts
└── app.routes.ts        # Routing config
```

## Color Palette

- Soft Mint Green: #D1E8E2
- Dark Cyan: #19747E
- Light Blue: #A9D6E5
- Platinum: #E2E2E2
