# Java Backend Developer Portfolio

A professional portfolio website tailored for a Java Backend Developer, showcasing skills in Spring Boot, REST APIs, and robust server-side systems.

## Features

- **Hero Section**: Highlights specialization in Java Backend development.
- **About Me**: Detailing core competencies and academic background.
- **Technical Skills**: Categorized display of Java ecosystem, databases, and DevOps tools.
- **Projects Showcase**: Academic and personal projects emphasizing backend logic.
- **Contact Form**: Functional contact form for professional inquiries.
- **Responsive Design**: Optimized for desktop and mobile viewing.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express (for form submission handling).
- **Database**: PostgreSQL with Drizzle ORM.
- **Build Tool**: Vite.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Setup**:
   Ensure you have a PostgreSQL database available and set the `DATABASE_URL` environment variable.
   ```bash
   npm run db:push
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

## Project Structure

- `client/`: React frontend code.
- `server/`: Express backend and database logic.
- `shared/`: Shared schemas and route definitions.
- `attached_assets/`: Static image assets.
