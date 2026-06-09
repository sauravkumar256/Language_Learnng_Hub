# Quick Start Guide

## Prerequisites
- Node.js v14+ installed
- MongoDB installed locally or MongoDB Atlas account
- Google Gemini API key

## 5-Minute Quick Start

### 1. Setup MongoDB
```bash
# If using MongoDB locally, ensure it's running
# Or use MongoDB Atlas: https://www.mongodb.com/cloud/atlas

# Connection string format:
# mongodb://localhost:27017/learning-app
# or
# mongodb+srv://username:password@cluster.mongodb.net/learning-app
```

### 2. Setup Backend
```bash
cd backend
npm install

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/learning-app
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
MAX_FILE_SIZE=10485760
EOF

# Start backend
npm run dev
# Server will run on http://localhost:5000
```

### 3. Setup Frontend (New Terminal)
```bash
cd frontend
npm install

# Create .env file
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF

# Start frontend
npm start
# App will open at http://localhost:3000
```

## Getting Your API Keys

### Google Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Get API Key"
3. Copy the key and paste it in backend `.env`

### MongoDB Atlas (Optional - for cloud database)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a project and cluster
4. Get your connection string
5. Update MONGODB_URI in .env

## Troubleshooting

### Port 5000 already in use
```bash
# Kill process on port 5000
# Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Port 3000 already in use
```bash
# Change port in frontend package.json or terminal
PORT=3001 npm start
```

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection string in .env
- Check firewall settings for MongoDB Atlas

### CORS Errors
- Ensure backend is running on http://localhost:5000
- Check REACT_APP_API_URL in frontend .env

### API Key Errors
- Verify GEMINI_API_KEY is valid in backend .env
- Test API key at https://makersuite.google.com/app/apikey

## Test the Application

1. **Register**: Go to http://localhost:3000 and create an account
2. **Upload**: Go to Documents and upload a PDF
3. **Generate**: Try generating flashcards or a quiz
4. **Chat**: Ask questions about your document in the chat

## Common Commands

### Backend
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

### Frontend
```bash
# Development
npm start

# Build for production
npm build

# Run tests
npm test
```

## Project Structure Reminder

```
mern.stack/
├── backend/          # Node.js/Express API
├── frontend/         # React app
├── README.md         # Full documentation
└── DEPLOYMENT.md     # Deployment guide
```

## Next Steps

1. Explore the Dashboard after login
2. Upload your first PDF document
3. Generate AI content (summaries, flashcards, quizzes)
4. Try the AI chat feature
5. Take quizzes and review results

## Tips

- Use smaller PDF files first for faster processing
- Save your API keys securely, never commit .env files
- Keep your MongoDB connection string safe
- Test locally before deploying to production

## Need Help?

- Check the README.md for detailed documentation
- Review API endpoints in API_REFERENCE.md
- Check error logs in terminal/console

Happy Learning! 🎓
