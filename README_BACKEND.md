# BotAI Backend

A Node.js/Express backend API for interacting with multiple free AI models. Supports text generation, image generation, and conversation management with MongoDB.

## Features

✨ **Multiple AI Models**

- Hugging Face (text & image)
- Together AI (text & image)
- Replicate (text & image)
- Google Gemini (text)
- Ollama (local text models)

🔐 **Authentication**

- JWT-based authentication
- User registration and login
- Secure password hashing with bcryptjs

💾 **Database**

- MongoDB for storing conversations and generated content
- User management and API usage tracking

🎯 **Core Features**

- Text generation from multiple AI services
- Image generation
- Conversation management
- Content bookmarking
- API usage tracking per user

## Prerequisites

- Node.js v16+
- MongoDB (local or cloud)
- npm or yarn

## Installation

### 1. Clone and Setup

```bash
cd botai-backend
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/botai

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# AI Services API Keys
HUGGING_FACE_API_KEY=your_key_here
TOGETHER_API_KEY=your_key_here
REPLICATE_API_TOKEN=your_token_here
GOOGLE_API_KEY=your_key_here

# Local Ollama
OLLAMA_BASE_URL=http://localhost:11434

# CORS
CORS_ORIGIN=http://localhost:3000
```

### 3. Get API Keys

#### Free API Keys:

1. **Hugging Face**: https://huggingface.co/settings/tokens
2. **Together AI**: https://www.together.ai/
3. **Replicate**: https://replicate.com/api
4. **Google Gemini**: https://ai.google.dev/
5. **Ollama**: https://ollama.ai/ (free, runs locally)

### 4. Start MongoDB

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### 5. Start the Server

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User

```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123",
  "confirmPassword": "securepass123"
}
```

**Response:**

```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

#### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

#### Get Current User

```bash
GET /api/auth/me
Authorization: Bearer <token>
```

### AI Generation

#### Generate Text

```bash
POST /api/ai/generate-text
Authorization: Bearer <token>
Content-Type: application/json

{
  "prompt": "Write a short story about a robot",
  "model": "huggingface",
  "conversationId": "optional-conversation-id"
}
```

**Supported models:**

- `huggingface`
- `together`
- `replicate`
- `gemini`
- `ollama`

#### Generate Image

```bash
POST /api/ai/generate-image
Authorization: Bearer <token>
Content-Type: application/json

{
  "prompt": "A beautiful landscape with mountains",
  "model": "replicate"
}
```

#### Get Generated Content

```bash
GET /api/ai/content?contentType=text&model=huggingface
Authorization: Bearer <token>
```

#### Bookmark Content

```bash
POST /api/ai/content/:contentId/bookmark
Authorization: Bearer <token>
```

### Conversations

#### Create Conversation

```bash
POST /api/conversations
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My First Chat",
  "aiModel": "together",
  "topic": "text"
}
```

#### Get All Conversations

```bash
GET /api/conversations
Authorization: Bearer <token>
```

#### Get Single Conversation

```bash
GET /api/conversations/:conversationId
Authorization: Bearer <token>
```

#### Update Conversation

```bash
PUT /api/conversations/:conversationId
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title"
}
```

#### Add Message to Conversation

```bash
POST /api/conversations/:conversationId/messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "user",
  "content": "Hello, how are you?",
  "model": "together"
}
```

#### Delete Conversation

```bash
DELETE /api/conversations/:conversationId
Authorization: Bearer <token>
```

## Project Structure

```
botai-backend/
├── src/
│   ├── config/
│   │   ├── config.js          # Configuration management
│   │   └── database.js        # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── aiController.js    # AI generation logic
│   │   └── conversationController.js  # Conversation logic
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Conversation.js    # Conversation schema
│   │   └── GeneratedContent.js # Generated content schema
│   ├── services/
│   │   ├── huggingFaceService.js
│   │   ├── togetherService.js
│   │   ├── replicateService.js
│   │   ├── geminiService.js
│   │   └── ollamaService.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── aiRoutes.js
│   │   └── conversationRoutes.js
│   ├── utils/
│   │   └── helpers.js
│   └── index.js               # Main server file
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Using Ollama Locally

For completely free, offline AI models:

```bash
# 1. Install Ollama: https://ollama.ai/

# 2. Download a model
ollama pull llama2

# 3. Start Ollama (runs on port 11434)
ollama serve

# 4. Use in API
POST /api/ai/generate-text
{
  "prompt": "Hello!",
  "model": "ollama"
}
```

## Error Handling

All errors return JSON with appropriate HTTP status codes:

```json
{
  "message": "Error description"
}
```

Common status codes:

- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found
- `409` - Conflict (duplicate)
- `500` - Server error

## Next Steps

1. **Frontend Integration**: Connect your React/Vue frontend to these endpoints
2. **Add More Models**: Extend services for additional AI providers
3. **Rate Limiting**: Implement rate limiting for free API tiers
4. **Caching**: Add Redis for caching frequent requests
5. **WebSocket**: For real-time conversation updates
6. **File Upload**: Support for image/document uploads

## Deployment

### Deploy to Heroku

```bash
# 1. Login to Heroku
heroku login

# 2. Create app
heroku create botai-backend

# 3. Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# 4. Deploy
git push heroku main
```

### Deploy to Vercel (Serverless)

```bash
npm install -g vercel
vercel
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

## Support

For questions or issues, please open a GitHub issue or contact the maintainers.

---

**Happy coding!** 🚀
