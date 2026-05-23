# NexusBlog - Full-Stack Blogging Platform

A modern, production-ready full-stack blogging platform built with Spring Boot 3 and React + Vite. Features a premium glassmorphism UI, Framer Motion animations, dark/light mode, and full JWT authentication.

## 🚀 Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS v4 (Glassmorphism + Dark Mode)
- Framer Motion (Animations)
- React Router DOM
- Axios (API Calls & Interceptors)
- React Quill (Rich Text Editor)
- React Toastify
- Lucide React (Icons)

**Backend:**
- Java 17 + Spring Boot 3.2.x
- Spring Security + JWT Authentication
- Spring Data JPA + Hibernate
- MySQL Database
- Maven
- Swagger / OpenAPI 3

## ✨ Features
- **User Authentication:** Secure JWT-based login/register with BCrypt hashing.
- **Blog Management:** Create, read, edit, and delete blog posts using a rich text editor.
- **Interactions:** Like/unlike posts, add and delete comments.
- **Discovery:** Real-time search, category filtering, trending posts, and pagination.
- **User Dashboard:** Manage your published posts and view activity statistics.
- **Premium UI:** Glassmorphism design, animated gradients, 3D hover effects, and smooth transitions.
- **Dark Mode:** Full dark mode support persisted in local storage.
- **Responsive:** Mobile-first approach ensuring a perfect experience on all devices.

## 🛠️ Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.x

### 1. Database Setup
1. Open MySQL and create a database named `blog_db`:
   ```sql
   CREATE DATABASE blog_db;
   ```
2. By default, the backend connects to `localhost:3306` with username `root` and password `root`. If yours differ, update `backend/src/main/resources/application.properties`.
3. (Optional) You can insert dummy data by executing the contents of `schema.sql` *after* running the backend once (so Hibernate creates the tables).

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
3. The API will start on `http://localhost:8080`.
4. API Documentation (Swagger) is available at: `http://localhost:8080/swagger-ui.html`

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. The application will start on `http://localhost:5173`.

## 📸 Demo Accounts
If you executed `schema.sql`, you can login with:
- **Email:** `admin@blog.com`
- **Password:** `password`

## 📁 Project Architecture
```
blog/
├── backend/                  # Spring Boot application
│   ├── src/main/java/...     # Controllers, Services, Entities, Repositories, Security
│   └── pom.xml               # Maven dependencies
├── frontend/                 # React application
│   ├── src/                  # Components, Pages, Context, Hooks, API
│   ├── package.json          # Node dependencies
│   └── tailwind.config.js    # Tailwind v4 configuration
└── schema.sql                # Dummy data script
```
