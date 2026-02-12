# Java Backend Developer Portfolio

A professional, full-stack portfolio website tailored for a Java Backend Developer. This project showcases skills in Spring Boot, REST APIs, and modern frontend development with React and Vite.

## 🚀 Tech Stack

### Backend
- **Core**: Java 21, Spring Boot 3.4.2
- **Data**: Spring Data JPA, H2 (Development) / PostgreSQL (Production)
- **Build**: Maven
- **Validation**: Lombok

### Frontend
- **Framework**: React 18, Vite
- **Styling**: Tailwind CSS, Framer Motion (Animations)
- **Icons**: Lucide React
- **Icons**: TanStack React Query (State Management)

## ✨ Key Features
- **Modern UI**: Clean, responsive design with glassmorphism and smooth animations.
- **Contact Persistence**: Functional contact form that persists messages to a Java backend.
- **Real-time Dev**: Vite development server with proxying to the Spring Boot API.
- **Robust Architecture**: Separation of concerns with a dedicated Spring Boot service layer.

## 🛠️ Getting Started

### Prerequisites
- **Java 21** or higher
- **Node.js 18** or higher
- **Maven** (system-wide or use provided wrapper in `java_backend`)

### Running the Backend
1. Navigate to the backend directory:
   ```bash
   cd java_backend
   ```
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on [http://localhost:8080](http://localhost:8080).

### Running the Frontend
1. Install dependencies (from the root directory):
   ```bash
   npm install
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
