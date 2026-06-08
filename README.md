# BotAI — Backend

## Short description

BotAI is a small backend service for a conversational assistant. This repository will provide HTTP endpoints, integration adapters for messaging platforms, and basic persistence for conversations and logs.

## Key Goals

- Provide a simple REST API for sending and receiving messages
- Support adapters for Slack, Discord, and Telegram
- Maintain testable, well-documented code with CI

## Tech stack (initial)

- Language: Python with FastAPI (recommended) or Node.js with Express
- Database: PostgreSQL or MongoDB
- Testing: pytest / jest

## Quickstart (development)

1. Clone the repo
2. Create a virtual environment and install dependencies (Python example):

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\Activate
pip install -r requirements.txt
```

3. Run the development server (example):

```bash
uvicorn app.main:app --reload
```

## Project layout (suggested)

- `api/` — HTTP route handlers
- `services/` — business logic and integration adapters
- `models/` — database models and schemas
- `tests/` — unit and integration tests

## Next steps

1. Choose the language and framework and add a `requirements.txt` or `package.json`
2. Scaffold a minimal health endpoint and add tests
3. Add CI (GitHub Actions) and linting

## Contributing

Contributions are welcome. Open issues for proposed features and submit PRs for code changes.

## License

TBD
