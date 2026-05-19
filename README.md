# SkillBridge India 🇮🇳

SkillBridge India is a modern, full-stack Skill Development and Job Portal built specifically to support the **Skill India Initiative**. It bridges the gap between skill acquisition and career opportunities for learners across India. 

The application features a robust **Laravel 11 API** backend paired with a beautiful, responsive, and interactive **React 18 & Tailwind CSS** frontend.

---

## 🚀 Key Features

### 📖 Learner & Course Portal
- **Interactive Course Catalog**: Browse, search, and enroll in certified skill courses.
- **Task Checklist System**: Track lesson-by-lesson progress inside course details. Progress is persisted locally.
- **Dynamic Certificate Generation**: Unlock and download a verified, beautifully designed completion certificate automatically once all course tasks are 100% completed.

### 💼 Jobs & Placement Board
- **Job Listings Directory**: Filter and search through real-world job opportunities by keyword, category, job type (Full-time, Part-time, Remote), and location.
- **Interactive Application Process**: Apply to jobs with a single click and track your applications in real-time.

### 📊 Personalized Dashboard
- **Progress Tracking**: View enrolled courses, progress bars, and application statuses.
- **Certificate Center**: View and re-download all earned credentials.

---

## 🛠 Tech Stack

### Backend
- **Framework**: Laravel 11
- **Database**: MySQL
- **Authentication**: Laravel Sanctum (Token-Based)
- **API Architecture**: RESTful JSON responses

### Frontend
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **State & Routing**: React Router DOM, React Context API (Auth & Toasts)
- **HTTP Client**: Axios

---

## 📂 Project Structure

```
├── app/                  # Laravel Models, Controllers, and Middleware
├── bootstrap/            # Laravel Bootstrapping configuration
├── config/               # Application configuration files
├── database/             # Migrations, Factories, and Seeders
├── frontend/             # React Vite Application
│   ├── src/
│   │   ├── components/   # Reusable UI elements (Navbar, TaskChecklist, ProtectedRoute)
│   │   ├── pages/        # View Pages (Home, Courses, CourseDetail, Jobs, JobDetail, Dashboard)
│   │   ├── AuthContext   # Global Auth & Token Management
│   │   ├── ToastContext  # App-wide Notifications
│   │   └── main.jsx      # Frontend Entry point
└── routes/api.php        # API Route declarations
```

---

## ⚙️ Installation & Setup

### Prerequisites
- PHP >= 8.2
- Composer
- Node.js & npm
- MySQL Server

### 1. Backend Setup
1. Clone the repository and navigate to the project directory.
2. Install PHP dependencies:
   ```bash
   composer install
   ```
3. Copy the environment configuration:
   ```bash
   cp .env.example .env
   ```
4. Generate the application key:
   ```bash
   php artisan key:generate
   ```
5. Configure your database settings in `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=skillbridge
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```
6. Run migrations and seed default courses/jobs:
   ```bash
   php artisan migrate --seed
   ```
7. Start the local Laravel server:
   ```bash
   php artisan serve
   ```
   *(Backend will run at `http://localhost:8000`)*

### 2. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install Node packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(Frontend will run at `http://localhost:5173` or similar local URL)*

---

## 🔒 Authentication Flow
The application uses **Laravel Sanctum** bearer tokens:
1. Upon successful login or registration, the API issues an `auth_token`.
2. The frontend stores this token in `localStorage`.
3. An Axios request interceptor (`frontend/src/api.js`) automatically attaches the token in the `Authorization: Bearer <token>` header for all subsequent API requests.
