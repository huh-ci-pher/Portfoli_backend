# Java Backend Developer# Portfolio: Java Backend & Premium UI

A high-performance personal portfolio built with a **Java Spring Boot** backend and a **React (Vite)** frontend, featuring premium animations and glassmorphism.

## 🚀 Features

### Backend (Java Spring Boot)
- **RESTful API**: Clean, transactional endpoints for contact form submissions.
- **Spring Data JPA**: Robust data persistence layer.
- **Maven**: Standardized dependency management and build automation.
- **H2/PostgreSQL**: Support for multiple database environments.

### Frontend (React + Vite)
- **Advanced Framer Motion**: Staggered entrance animations and floating tech icons.
- **Intersection Observer**: Dynamic Navbar that tracks active sections.
- **Custom Scrollbar**: Seamless, sleek UI design.
- **Glassmorphism**: High-blur, translucent components for a modern look.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Java 17+, Spring Boot 3.4.x, Maven, H2.

## 💻 Running Locally

### 1. Prerequisites
- JDK 17 or higher
- Node.js & npm
- Maven

### 2. Startup
1. **Start the Backend**:
   ```bash
   cd java_backend
   mvn spring-boot:run
   ```
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will start on [http://localhost:5000](http://localhost:5000) and automatically proxy API calls to the backend.

## 📁 Project Structure
- `java_backend/`: Spring Boot source code and Maven configuration.
- `client/`: React frontend source code.
- `shared/`: (Legacy) Shared TypeScript schemas.
- `attached_assets/`: Static image assets.

## 📝 License
MIT
