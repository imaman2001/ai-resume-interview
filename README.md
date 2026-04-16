# Gen-AI Interview Platform

A comprehensive full-stack interview management application powered by AI, designed to streamline the interview process with intelligent automation and seamless user experience.

## ✨ Features

- **AI-Powered Analysis**: Intelligent processing of interview data using AI services
- **User Authentication**: Secure login and registration system with token-based authentication
- **Interview Management**: Create, manage, and track interviews with detailed reporting
- **Protected Routes**: Role-based access control and protected endpoints
- **Interview Reports**: Generate comprehensive interview reports with AI insights
- **File Upload Support**: Handle interview media and documentation uploads
- **Responsive UI**: Modern, responsive frontend built with React and Vite
- **Real-time Updates**: Seamless data synchronization between frontend and backend

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **AI Integration**: Custom AI service for interview analysis
- **Architecture**: MVC pattern with services

### Frontend
- **Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: SCSS
- **State Management**: Context API
- **HTTP Client**: Custom API services
- **Routing**: React Router

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas connection string)

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone (https://github.com/imaman2001/ai-resume-interview/)
cd Gen-Ai
```

### 2. Backend Setup
```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gen-ai-interview
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd ../Frontend
npm install
```

Create a `.env` file in the Frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

## 📁 Project Structure

```
Gen-Ai/
├── Backend/
│   ├── src/
│   │   ├── config/          # Database and configuration files
│   │   ├── controllers/      # Request handlers (auth, interview)
│   │   ├── middlewares/      # Express middlewares (auth, file upload)
│   │   ├── models/           # Database schemas (user, interview, blacklist)
│   │   ├── routes/           # API route definitions
│   │   └── services/         # Business logic (AI service)
│   ├── server.js            # Server entry point
│   ├── app.js               # Express app configuration
│   └── package.json
│
└── Frontend/
    ├── src/
    │   ├── features/         # Feature modules (auth, interview)
    │   ├── style/            # Global styles
    │   ├── App.jsx           # Main app component
    │   ├── app.routes.jsx    # Route definitions
    │   └── main.jsx          # Entry point
    ├── public/               # Static assets
    ├── vite.config.js
    └── package.json
```

## 🔧 Configuration

### Backend Configuration
The backend uses environment variables for configuration. Key files:
- `src/config/database.js` - MongoDB connection setup
- `src/middlewares/auth.middleware.js` - JWT verification
- `src/services/ai.service.js` - AI integration logic

### Frontend Configuration
- `src/features/auth/services/auth.api.js` - Authentication API calls
- `src/features/interview/services/interview.api.js` - Interview API calls
- `vite.config.js` - Vite build configuration

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Interviews
- `GET /api/interviews` - Get all interviews
- `POST /api/interviews` - Create new interview
- `GET /api/interviews/:id` - Get interview details
- `PUT /api/interviews/:id` - Update interview
- `DELETE /api/interviews/:id` - Delete interview
- `GET /api/interviews/:id/report` - Get interview report

## 💻 Development

### Running Backend
```bash
cd Backend
npm start
```
Server runs on `http://localhost:5000`

### Running Frontend
```bash
cd Frontend
npm run dev
```
Application runs on `http://localhost:5173`

### Build for Production
```bash
# Backend
cd Backend
npm run build

# Frontend
cd Frontend
npm run build
```

## 🧪 Testing

```bash
# Backend tests (if configured)
cd Backend
npm test

# Frontend tests (if configured)
cd Frontend
npm test
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
1. User registers/logs in via `/api/auth/login` endpoint
2. Server returns a JWT token
3. Token is stored in client-side storage
4. Token is sent in Authorization header for protected routes
5. Backend validates token using `auth.middleware.js`

## 📝 Database Models

- **User**: User account information and credentials
- **Interview**: Interview details and metadata
- **InterviewReport**: AI-generated interview analysis and insights
- **Blacklist**: Token blacklist for logout functionality

---

**Made with ❤️ by Amandeep**
