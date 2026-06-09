# Learning Hub - AI-Powered Study Application

A full-stack MERN application that combines AI capabilities with modern learning tools for students, featuring W3Schools-style language learning platform.

## Features

1. **User Authentication** – Secure login & signup with JWT
2. **PDF Upload & Management** – Upload, store, and manage study documents with file size tracking
3. **Embedded PDF Viewer** – Read documents directly within the app
4. **AI-Powered Chat** – Ask questions about your documents with context-aware AI responses using Google Gemini
5. **AI Document Summary** – Generate concise summaries of entire documents with one click
6. **AI Concept Explainer** – Get detailed explanations of specific topics from your documents
7. **Auto-Generated Flashcards** – Create flashcard sets automatically from document content with flip animation
8. **AI Quiz Generator** – Generate custom multiple-choice quizzes with configurable question counts
9. **Quiz Results & Analytics** – View detailed score breakdowns with correct answers and explanations
10. **Progress Tracking Dashboard** – Monitor total documents, flashcards, and quizzes with recent activity feed
11. **Favorites System** – Mark important flashcards for quick review
12. **🎓 Structured Lessons** – W3Schools-style language learning curriculum (HTML, CSS, JavaScript, Python, SQL, React, Node.js, MongoDB)
13. **Interactive Exercises** – Practice coding with hints and solutions
14. **Progress Tracking** – Monitor lesson completion and learning progress
15. **W3Schools Professional Design** – Clean, dark-themed interface matching W3Schools standards
16. **Responsive UI** – Modern, mobile-friendly design built with Tailwind CSS and inline styles

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB
- JWT Authentication
- Google Generative AI (Gemini)
- Multer for file uploads
- Lesson management system

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios for API calls
- PDF.js for PDF viewing
- React Icons for UI elements

## Project Structure

```
mern.stack/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Document.js
│   │   │   ├── Chat.js
│   │   │   ├── Flashcard.js
│   │   │   ├── Quiz.js
│   │   │   ├── QuizResult.js
│   │   │   ├── Lesson.js (NEW)
│   │   │   └── LessonProgress.js (NEW)
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── documentController.js
│   │   │   ├── chatController.js
│   │   │   ├── flashcardController.js
│   │   │   ├── quizController.js
│   │   │   └── dashboardController.js
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── config/
│   │   └── server.js
│   ├── uploads/
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Dashboard.js
    │   │   ├── Documents.js
    │   │   ├── Flashcards.js
    │   │   ├── Quizzes.js
    │   │   └── Chat.js
    │   ├── components/
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/learning-app
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
MAX_FILE_SIZE=10485760
```

5. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Documents
- `POST /api/documents/upload` - Upload a PDF
- `GET /api/documents` - Get all documents
- `GET /api/documents/:id` - Get specific document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Chat
- `POST /api/chat/message` - Send message to AI
- `GET /api/chat/history/:documentId` - Get chat history
- `DELETE /api/chat/:documentId` - Clear chat

### Flashcards
- `POST /api/flashcards/generate` - Generate flashcards
- `GET /api/flashcards` - Get all flashcards
- `GET /api/flashcards/:id` - Get specific flashcard
- `PUT /api/flashcards/:id` - Update flashcard
- `DELETE /api/flashcards/:id` - Delete flashcard

### Quizzes
- `POST /api/quizzes/generate` - Generate quiz
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get specific quiz
- `POST /api/quizzes/submit` - Submit quiz answers
- `GET /api/quizzes/results` - Get all results
- `GET /api/quizzes/results/:id` - Get specific result

### Dashboard
- `GET /api/dashboard` - Get dashboard stats
- `GET /api/dashboard/summary/:documentId` - Generate summary
- `POST /api/dashboard/explain/:documentId` - Explain concept

## Usage

1. **Sign Up**: Create a new account with email and password
2. **Login**: Log in with your credentials
3. **Upload Documents**: Upload PDF files from the Documents section
4. **Generate AI Content**: 
   - Generate summaries, flashcards, and quizzes from your documents
   - Ask questions via AI Chat
5. **Review**: Use flashcards and take quizzes to study
6. **Track Progress**: View your dashboard for stats and analytics

## Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT expiration time
- `PORT` - Server port
- `GEMINI_API_KEY` - Google Gemini API key
- `NODE_ENV` - Environment (development/production)
- `MAX_FILE_SIZE` - Maximum upload file size

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL

## Features Detailed

### 1. Authentication
Secure user registration and login using JWT tokens stored in localStorage.

### 2. Document Management
- Upload PDF files with title
- Track file size and upload date
- Favorite important documents
- Delete documents

### 3. AI-Powered Learning
- **Chat**: Ask questions about documents using Google Gemini API
- **Summaries**: Auto-generate document summaries
- **Concept Explanation**: Get detailed explanations of topics
- **Flashcards**: Auto-generate flashcards with flip animation
- **Quizzes**: Auto-generate multiple-choice quizzes

### 4. Quiz System
- Generate quizzes from documents
- Submit answers and get immediate feedback
- View detailed results with explanations
- Track score history

### 5. Dashboard
- View total documents, flashcards, and quizzes
- See average quiz scores
- View recent activity feed
- Quick navigation to all features

## Future Enhancements

- PDF annotations and highlighting
- Collaborative study groups
- Mobile app (React Native)
- Advanced analytics and learning insights
- Spaced repetition algorithm for flashcards
- Custom quiz categories
- Social sharing features
- Progress streaks and gamification
- Offline mode support

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
