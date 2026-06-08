# 🚀 Quick Start Guide

## Step 1: Setup Environment

```bash
# Copy the example env file
cp .env.example .env

# Edit .env with your API keys
# nano .env  (or use your editor)
```

## Step 2: Get Free API Keys

### Essential (Pick at least one):

1. **Hugging Face** (Free text/image)
   - Go to: https://huggingface.co/settings/tokens
   - Create a new token → Copy to `.env` as `HUGGING_FACE_API_KEY`

2. **Together AI** (Free text/image - generous free tier)
   - Go to: https://www.together.ai/
   - Sign up → Get API key → Copy to `.env` as `TOGETHER_API_KEY`

3. **Replicate** (Free image generation)
   - Go to: https://replicate.com/api
   - Sign up with GitHub → Get API token → Copy to `.env` as `REPLICATE_API_TOKEN`

4. **Google Gemini** (Free text generation)
   - Go to: https://ai.google.dev/
   - Create API key → Copy to `.env` as `GOOGLE_API_KEY`

5. **Ollama** (100% Free - runs locally, no internet needed)
   - Download: https://ollama.ai/
   - Run: `ollama serve`
   - Optional: `ollama pull llama2` for better model

## Step 3: Setup MongoDB

### Option A: Local MongoDB

```bash
# Install MongoDB Community Edition
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/

# Start MongoDB
mongod
```

### Option B: MongoDB Atlas (Cloud - Free)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env`:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/botai
   ```

## Step 4: Start Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

You should see:

```
🚀 Server running on http://localhost:5000
📝 Environment: development
🔌 Available AI Services:
   - Hugging Face
   - Together
   - Replicate
   - Gemini
   - Ollama (Local)
```

## Step 5: Test the API

### Register a new user:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

Copy the `token` from the response.

### Generate some text:

```bash
curl -X POST http://localhost:5000/api/ai/generate-text \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Hello, how are you?",
    "model": "huggingface"
  }'
```

### Create a conversation:

```bash
curl -X POST http://localhost:5000/api/conversations \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Chat about AI",
    "aiModel": "together",
    "topic": "text"
  }'
```

## Troubleshooting

### ❌ "Cannot connect to MongoDB"

- Make sure MongoDB is running (`mongod` command)
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, ensure IP whitelist includes your IP

### ❌ "401 Unauthorized"

- Make sure you're sending the token in `Authorization: Bearer <token>` header

### ❌ "API key invalid"

- Check your API key in `.env`
- Make sure there are no extra spaces or quotes

### ❌ "Ollama connection failed"

- Make sure Ollama is running (`ollama serve`)
- Check `OLLAMA_BASE_URL` is correct (default: http://localhost:11434)

## Next Steps

1. **Connect Frontend**: Your frontend can now call these endpoints
2. **Add More AI Models**: See `src/services/` to add more providers
3. **Deploy**: Push to GitHub, then deploy to Heroku/Vercel
4. **Enhance**: Add WebSocket for real-time chat, file uploads, etc.

## Free API Tier Limits (Important!)

- **Hugging Face**: Inference API is free but may be slow
- **Together AI**: ~$1 free credits monthly
- **Replicate**: $5 free credits monthly
- **Gemini**: 60 requests/min free
- **Ollama**: Unlimited (runs locally)

---

Happy building! 🎉
