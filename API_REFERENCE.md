# API Reference

## Base URL
```
http://localhost:5000/api (development)
https://your-api-domain.com/api (production)
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

Response (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login User
**POST** `/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

Response (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Get User Profile
**GET** `/auth/profile`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "profileImage": null,
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

---

## Document Endpoints

### Upload Document
**POST** `/documents/upload`

Headers:
```
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

Form data:
```
file: <PDF file>
title: "Study Material"
```

Response (201):
```json
{
  "message": "Document uploaded successfully",
  "document": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "title": "Study Material",
    "fileName": "material.pdf",
    "filePath": "/uploads/1234567890-material.pdf",
    "fileSize": 1048576,
    "mimeType": "application/pdf",
    "uploadedAt": "2024-01-15T10:00:00Z",
    "isFavorite": false
  }
}
```

### Get All Documents
**GET** `/documents`

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Study Material",
    "fileName": "material.pdf",
    "fileSize": 1048576,
    "uploadedAt": "2024-01-15T10:00:00Z",
    "isFavorite": false
  }
]
```

### Get Single Document
**GET** `/documents/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Study Material",
  "fileName": "material.pdf",
  "filePath": "/uploads/1234567890-material.pdf",
  "fileSize": 1048576,
  "summary": "This document contains...",
  "isFavorite": false
}
```

### Update Document
**PUT** `/documents/:id`

Request body:
```json
{
  "title": "Updated Title",
  "isFavorite": true,
  "summary": "Document summary..."
}
```

Response (200):
```json
{
  "message": "Document updated",
  "document": { /* updated document */ }
}
```

### Delete Document
**DELETE** `/documents/:id`

Response (200):
```json
{
  "message": "Document deleted successfully"
}
```

---

## Chat Endpoints

### Send Message
**POST** `/chat/message`

Request body:
```json
{
  "documentId": "507f1f77bcf86cd799439011",
  "message": "What is the main topic?"
}
```

Response (200):
```json
{
  "message": "Message sent successfully",
  "chat": {
    "_id": "507f1f77bcf86cd799439015",
    "userId": "507f1f77bcf86cd799439012",
    "documentId": "507f1f77bcf86cd799439011",
    "messages": [
      {
        "type": "user",
        "content": "What is the main topic?",
        "timestamp": "2024-01-15T10:00:00Z"
      },
      {
        "type": "bot",
        "content": "The main topic is...",
        "timestamp": "2024-01-15T10:00:05Z"
      }
    ]
  }
}
```

### Get Chat History
**GET** `/chat/history/:documentId`

Response (200):
```json
{
  "messages": [
    { "type": "user", "content": "...", "timestamp": "..." },
    { "type": "bot", "content": "...", "timestamp": "..." }
  ]
}
```

### Clear Chat
**DELETE** `/chat/:documentId`

Response (200):
```json
{
  "message": "Chat cleared successfully"
}
```

---

## Flashcard Endpoints

### Generate Flashcards
**POST** `/flashcards/generate`

Request body:
```json
{
  "documentId": "507f1f77bcf86cd799439011",
  "setName": "Biology Study Set",
  "count": 10
}
```

Response (201):
```json
{
  "message": "Flashcards generated successfully",
  "flashcard": {
    "_id": "507f1f77bcf86cd799439020",
    "userId": "507f1f77bcf86cd799439012",
    "documentId": "507f1f77bcf86cd799439011",
    "setName": "Biology Study Set",
    "cards": [
      {
        "front": "What is photosynthesis?",
        "back": "Process where plants convert light energy into chemical energy"
      }
    ],
    "isFavorite": false,
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### Get All Flashcards
**GET** `/flashcards`

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439020",
    "setName": "Biology Study Set",
    "cards": [ /* card array */ ],
    "isFavorite": false,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Single Flashcard Set
**GET** `/flashcards/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439020",
  "setName": "Biology Study Set",
  "cards": [ /* card array */ ],
  "isFavorite": false
}
```

### Update Flashcard
**PUT** `/flashcards/:id`

Request body:
```json
{
  "setName": "Updated Set Name",
  "cards": [ /* new cards */ ],
  "isFavorite": true
}
```

### Delete Flashcard
**DELETE** `/flashcards/:id`

Response (200):
```json
{
  "message": "Flashcard deleted"
}
```

---

## Quiz Endpoints

### Generate Quiz
**POST** `/quizzes/generate`

Request body:
```json
{
  "documentId": "507f1f77bcf86cd799439011",
  "title": "Biology Quiz",
  "questionCount": 5
}
```

Response (201):
```json
{
  "message": "Quiz generated successfully",
  "quiz": {
    "_id": "507f1f77bcf86cd799439030",
    "userId": "507f1f77bcf86cd799439012",
    "documentId": "507f1f77bcf86cd799439011",
    "title": "Biology Quiz",
    "questions": [
      {
        "question": "What is photosynthesis?",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": "Option A",
        "explanation": "Explanation text"
      }
    ],
    "totalQuestions": 5,
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

### Get All Quizzes
**GET** `/quizzes`

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439030",
    "title": "Biology Quiz",
    "totalQuestions": 5,
    "createdAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Single Quiz
**GET** `/quizzes/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439030",
  "title": "Biology Quiz",
  "questions": [ /* questions array */ ],
  "totalQuestions": 5
}
```

### Submit Quiz
**POST** `/quizzes/submit`

Request body:
```json
{
  "quizId": "507f1f77bcf86cd799439030",
  "answers": ["Option A", "Option B", "Option A", "Option C", "Option B"]
}
```

Response (201):
```json
{
  "message": "Quiz submitted successfully",
  "result": {
    "score": 4,
    "totalQuestions": 5,
    "percentage": 80,
    "answers": [
      {
        "questionIndex": 0,
        "selectedAnswer": "Option A",
        "isCorrect": true,
        "explanation": "..."
      }
    ]
  }
}
```

### Get All Results
**GET** `/quizzes/results`

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439040",
    "score": 4,
    "totalQuestions": 5,
    "percentage": 80,
    "completedAt": "2024-01-15T10:00:00Z"
  }
]
```

### Get Single Result
**GET** `/quizzes/results/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439040",
  "score": 4,
  "totalQuestions": 5,
  "percentage": 80,
  "answers": [ /* answers array */ ],
  "completedAt": "2024-01-15T10:00:00Z"
}
```

---

## Dashboard Endpoints

### Get Dashboard Stats
**GET** `/dashboard`

Response (200):
```json
{
  "stats": {
    "totalDocuments": 5,
    "totalFlashcards": 3,
    "totalQuizzes": 2,
    "totalQuizResults": 8,
    "averageScore": 85
  },
  "recentActivity": {
    "documents": [ /* recent documents */ ],
    "quizResults": [ /* recent results */ ]
  }
}
```

### Generate Document Summary
**GET** `/dashboard/summary/:documentId`

Response (200):
```json
{
  "summary": "This document discusses the fundamentals of biology..."
}
```

### Explain Concept
**POST** `/dashboard/explain/:documentId`

Request body:
```json
{
  "concept": "Photosynthesis"
}
```

Response (200):
```json
{
  "concept": "Photosynthesis",
  "explanation": "Photosynthesis is a biochemical process where plants convert light energy into chemical energy..."
}
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 - Bad Request
```json
{
  "message": "Invalid request parameters"
}
```

### 401 - Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```

### 403 - Forbidden
```json
{
  "message": "Not authorized"
}
```

### 404 - Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 - Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. Consider adding:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per API key

---

## Pagination (Future Enhancement)

Planned for future versions:
```
GET /documents?page=1&limit=10
GET /quizzes?page=1&limit=20
```

---

For more information, see the main README.md file.
