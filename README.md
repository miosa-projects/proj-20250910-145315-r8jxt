# Task Management REST API

A production-ready Node.js/Express REST API for managing tasks with PostgreSQL.

## Features
- CRUD operations for tasks
- Filtering, pagination, search
- Priority levels (low/medium/high)
- Due dates
- Docker & docker-compose ready
- Comprehensive tests with Jest
- Input validation with Joi
- Secure headers with Helmet
- CORS enabled

## Quick Start

1. Clone repo
2. Copy `.env.example` to `.env` and adjust
3. Run:
   ```bash
   docker-compose up
   ```
4. Visit http://localhost:3000/health

## Local Development

```bash
npm install
npm run dev
```

## Testing
```bash
npm test
```

## API Endpoints

| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | /api/v1/tasks      | List tasks          |
| POST   | /api/v1/tasks      | Create task         |
| GET    | /api/v1/tasks/:id  | Get task            |
| PUT    | /api/v1/tasks/:id  | Update task         |
| DELETE | /api/v1/tasks/:id  | Delete task         |

Query params: `?completed=true&priority=high&search=foo&page=2&limit=10`

## License
MIT