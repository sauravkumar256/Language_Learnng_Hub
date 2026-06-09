# Project Structure Overview

## Complete File Tree

```
mern.stack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js               # MongoDB connection
│   │   ├── models/
│   │   │   ├── User.js                   # User schema with bcrypt
│   │   │   ├── Document.js               # PDF document schema
│   │   │   ├── Chat.js                   # Chat conversation schema
│   │   │   ├── Flashcard.js              # Flashcard sets schema
│   │   │   ├── Quiz.js                   # Quiz schema
│   │   │   └── QuizResult.js             # Quiz results schema
│   │   ├── controllers/
│   │   │   ├── authController.js         # Authentication logic
│   │   │   ├── documentController.js     # Document management
│   │   │   ├── chatController.js         # AI chat logic
│   │   │   ├── flashcardController.js    # Flashcard generation
│   │   │   ├── quizController.js         # Quiz generation & results
│   │   │   └── dashboardController.js    # Dashboard & stats
│   │   ├── routes/
│   │   │   ├── authRoutes.js             # /api/auth endpoints
│   │   │   ├── documentRoutes.js         # /api/documents endpoints
│   │   │   ├── chatRoutes.js             # /api/chat endpoints
│   │   │   ├── flashcardRoutes.js        # /api/flashcards endpoints
│   │   │   ├── quizRoutes.js             # /api/quizzes endpoints
│   │   │   └── dashboardRoutes.js        # /api/dashboard endpoints
│   │   ├── middleware/
│   │   │   └── auth.js                   # JWT authentication middleware
│   │   ├── utils/
│   │   │   ├── tokenUtils.js             # JWT token generation
│   │   │   └── aiService.js              # Google Gemini AI service
│   │   └── server.js                     # Express app setup
│   ├── uploads/                          # Directory for uploaded PDFs
│   ├── package.json                      # Backend dependencies
│   └── .env.example                      # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── config/
│   │   │   └── config.js                 # Configuration & endpoints
│   │   ├── context/
│   │   │   └── AuthContext.js            # Authentication context
│   │   ├── utils/
│   │   │   └── api.js                    # API client & endpoints
│   │   ├── components/
│   │   │   ├── Navigation.js             # Navigation bar
│   │   │   └── Common.js                 # Common UI components
│   │   ├── pages/
│   │   │   ├── Login.js                  # Login page
│   │   │   ├── Signup.js                 # Registration page
│   │   │   ├── Dashboard.js              # Main dashboard
│   │   │   ├── Documents.js              # Document list & upload
│   │   │   ├── DocumentDetail.js         # Document detail & AI tools
│   │   │   ├── Flashcards.js             # Flashcard viewer
│   │   │   ├── Quizzes.js                # Quiz interface
│   │   │   └── Chat.js                   # AI chat interface
│   │   ├── App.js                        # Main app routing
│   │   ├── index.js                      # React entry point
│   │   └── index.css                     # Global styles
│   ├── public/
│   │   └── index.html                    # HTML template
│   ├── package.json                      # Frontend dependencies
│   ├── tailwind.config.js                # Tailwind CSS config
│   ├── postcss.config.js                 # PostCSS config
│   └── .env.example                      # Environment variables template
│
├── README.md                             # Complete documentation
├── QUICKSTART.md                         # Quick start guide
├── DEPLOYMENT.md                         # Deployment instructions
├── API_REFERENCE.md                      # API documentation
├── .gitignore                            # Git ignore rules
└── PROJECT_STRUCTURE.md                  # This file
```

## Directory Descriptions

### `/backend/src/`
Core backend application code organized by responsibility:
- **config/**: Database and environment configuration
- **models/**: MongoDB schemas for all data entities
- **controllers/**: Business logic for each feature
- **routes/**: API endpoint definitions
- **middleware/**: Authentication and request processing
- **utils/**: Shared utilities and services
- **server.js**: Application entry point

### `/backend/uploads/`
Stores uploaded PDF files securely with hashed file names

### `/frontend/src/`
React application organized by feature and type:
- **config/**: Application configuration and constants
- **context/**: React context for global state (auth)
- **utils/**: API client and shared utilities
- **components/**: Reusable UI components
- **pages/**: Full page components for routes

### `/frontend/public/`
Static assets and HTML template

## Key Features By File

### Authentication
- **Files**: User.js, authController.js, authRoutes.js, AuthContext.js
- **Features**: Register, login, JWT tokens, password hashing

### Document Management
- **Files**: Document.js, documentController.js, documentRoutes.js
- **Features**: Upload, store, retrieve, update, delete PDFs

### AI Integration
- **Files**: aiService.js, chatController.js, flashcardController.js, quizController.js
- **Features**: 
  - Chat with documents
  - Auto-generated summaries
  - Flashcard generation
  - Quiz generation
  - Concept explanations

### User Interface
- **Files**: All files in pages/ and components/
- **Features**:
  - Responsive design with Tailwind CSS
  - Navigation between features
  - Real-time feedback
  - Error handling

## Data Flow

```
Frontend (React)
    ↓ API Calls
Backend (Express)
    ↓ Process
    ↓ AI Requests (Google Gemini)
    ↓ DB Operations (MongoDB)
    ↓ Response
Frontend (React)
    ↓ Display
User
```

## API Endpoint Structure

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── GET /profile
├── /documents
│   ├── POST /upload
│   ├── GET /
│   ├── GET /:id
│   ├── PUT /:id
│   └── DELETE /:id
├── /chat
│   ├── POST /message
│   ├── GET /history/:documentId
│   └── DELETE /:documentId
├── /flashcards
│   ├── POST /generate
│   ├── GET /
│   ├── GET /:id
│   ├── PUT /:id
│   └── DELETE /:id
├── /quizzes
│   ├── POST /generate
│   ├── GET /
│   ├── GET /:id
│   ├── POST /submit
│   ├── GET /results
│   └── GET /results/:id
└── /dashboard
    ├── GET /
    ├── GET /summary/:documentId
    └── POST /explain/:documentId
```

## Technology Stack Summary

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime |
| Express | Web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ORM |
| JWT | Token authentication |
| bcryptjs | Password hashing |
| Google Generative AI | AI/ML capabilities |
| Multer | File upload handling |
| CORS | Cross-origin requests |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| React Router v6 | Client routing |
| Tailwind CSS | Styling |
| Axios | HTTP client |
| Context API | State management |
| PDF.js | PDF viewing |

## Environment Files

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/learning-app
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
GEMINI_API_KEY=your_api_key
NODE_ENV=development
MAX_FILE_SIZE=10485760
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Installation Paths

```
1. Clone repository
2. Setup Backend:
   - npm install
   - Create .env file
   - npm run dev
3. Setup Frontend (new terminal):
   - npm install
   - Create .env file
   - npm start
4. Open http://localhost:3000
```

## Code Organization Best Practices

### Models
- Define schema with validation
- Include methods for common operations
- Use proper data types and relationships

### Controllers
- Handle business logic
- Validate input
- Call appropriate services
- Return structured responses

### Routes
- Define endpoints clearly
- Apply middleware (auth)
- Use proper HTTP methods

### Utils
- Reusable functions
- External service integration
- Helper functions

### Components
- Single responsibility
- Props-based configuration
- Reusable patterns

## Scalability Considerations

### Database
- Add indexes on frequently queried fields
- Implement pagination
- Archive old data

### Backend
- Add caching layer (Redis)
- Implement rate limiting
- Use message queues for heavy processing

### Frontend
- Code splitting
- Lazy loading components
- Image optimization

## Security Measures Implemented

1. ✅ Password hashing with bcryptjs
2. ✅ JWT token authentication
3. ✅ Protected routes
4. ✅ Environment variables for secrets
5. ✅ CORS configuration
6. ✅ File upload validation

## Monitoring and Logging

- Consider adding:
  - Winston/Morgan for logging
  - PM2 for process management
  - Sentry for error tracking
  - DataDog for monitoring

## Next Steps for Enhancement

1. Add unit/integration tests
2. Implement caching
3. Add advanced analytics
4. Mobile app development
5. Real-time notifications
6. Collaborative features
7. Advanced search functionality
