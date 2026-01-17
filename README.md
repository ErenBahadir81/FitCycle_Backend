# FitCycle Backend

A comprehensive NestJS backend for fitness tracking application with MongoDB.

## Features

- **User Management**: User authentication with Google OAuth support
- **Muscle Groups**: Hierarchical muscle group classification (MuscleGroups → SubMuscleGroups)
- **Workout Programs**: Create workout templates with targeted muscle groups
- **Exercise Sets**: Define exercise sets within workouts
- **Workout Logging**: Log individual set performances (reps, weight, RIR)
- **Session Tracking**: Track complete workout sessions with start/end times

## Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB
- **ORM**: TypeORM (with MongoDB driver)
- **Validation**: class-validator & class-transformer
- **Schema**: Code-first approach

## Project Structure

```
src/
├── types/
│   ├── schemas/          # TypeORM entity definitions
│   └── dtos/             # Data Transfer Objects with validation
├── modules/
│   ├── user/
│   ├── muscle-group/
│   ├── sub-muscle-group/
│   ├── workout/
│   ├── set/
│   ├── user-workout/
│   └── session/
├── app.module.ts
└── main.ts
```

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/fitcycle
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

## Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000/api`

## API Documentation (Swagger)

Interactive API documentation is available through Swagger UI:

- **URL**: `http://localhost:3000/api/docs`
- **Features**:
  - Try out all API endpoints directly from the browser
  - View request/response schemas
  - Organized by resource tags (Users, Muscle Groups, etc.)
  - Auto-generated from code decorators

All endpoints are documented with:
- Operation summaries
- Request body schemas with validation rules
- Response status codes and descriptions
- Parameter descriptions

## 🔐 Authentication (Google OAuth)

The backend supports Google OAuth 2.0 authentication with JWT token generation.

### Authentication Flow:

1. **Login with Google**: Navigate to `/api/auth/google`
   - User is redirected to Google login page
   - User authorizes the application
   
2. **Callback**: Google redirects to `/api/auth/google/callback`
   - Backend receives user profile from Google
   - Creates or updates user in database
   - Stores Google OAuth tokens
   - Returns JWT access token

3. **Protected Routes**: Use JWT token in requests
   - Add header: `Authorization: Bearer <your-jwt-token>`
   - Access protected endpoints like `/api/auth/profile`

### Auth Endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/google` | GET | Initiate Google OAuth login |
| `/api/auth/google/callback` | GET | Google OAuth callback (automatic) |
| `/api/auth/profile` | GET | Get current user profile (requires JWT) |
| `/api/auth/test` | GET | Test auth module |

### Example Usage:

```bash
# 1. Login with Google (browser)
# Visit: http://localhost:3000/api/auth/google

# 2. After successful login, you'll receive JWT token in response:
{
  "message": "User information from google",
  "user": { ... },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

# 3. Use token in subsequent requests
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:3000/api/auth/profile
```

### Google OAuth Configuration:

Required environment variables (already configured):
- `GOOGLE_CLIENT_ID`: OAuth 2.0 Client ID
- `GOOGLE_CLIENT_SECRET`: OAuth 2.0 Client Secret
- `GOOGLE_CALLBACK_URL`: Callback URL for OAuth flow

**Note**: Make sure to add `http://localhost:3000/api/auth/google/callback` to your Google Cloud Console authorized redirect URIs.

## API Endpoints

All endpoints are prefixed with `/api`

### Users
- `POST /api/users` - Create user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Muscle Groups
- `POST /api/muscle-groups` - Create muscle group
- `GET /api/muscle-groups` - Get all muscle groups
- `GET /api/muscle-groups/:id` - Get muscle group by ID
- `PATCH /api/muscle-groups/:id` - Update muscle group
- `DELETE /api/muscle-groups/:id` - Delete muscle group

### Sub Muscle Groups
- `POST /api/sub-muscle-groups` - Create sub muscle group
- `GET /api/sub-muscle-groups` - Get all sub muscle groups
- `GET /api/sub-muscle-groups/:id` - Get sub muscle group by ID
- `PATCH /api/sub-muscle-groups/:id` - Update sub muscle group
- `DELETE /api/sub-muscle-groups/:id` - Delete sub muscle group

### Workouts
- `POST /api/workouts` - Create workout
- `GET /api/workouts` - Get all workouts
- `GET /api/workouts/:id` - Get workout by ID
- `PATCH /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

### Sets
- `POST /api/sets` - Create set
- `GET /api/sets` - Get all sets
- `GET /api/sets/:id` - Get set by ID
- `PATCH /api/sets/:id` - Update set
- `DELETE /api/sets/:id` - Delete set

### User Workouts
- `POST /api/user-workouts` - Log a set
- `GET /api/user-workouts` - Get all logged sets
- `GET /api/user-workouts/:id` - Get log by ID
- `PATCH /api/user-workouts/:id` - Update log
- `DELETE /api/user-workouts/:id` - Delete log

### Sessions
- `POST /api/sessions` - Create session
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:id` - Get session by ID
- `PATCH /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Delete session

## Data Models

### User
- Username, name, surname, email
- Google OAuth tokens

### MuscleGroup
- Name, description
- Examples: Chest, Back, Legs

### SubMuscleGroup
- Reference to MuscleGroup
- Technical name, function description
- Examples: Upper Chest, Lower Back

### Workout
- Name, target RIR average, estimated duration
- Muscle targets with percentage breakdown

### Set
- Reference to Workout
- Exercise name, order, rest timer

### UserWorkout
- User's logged set data
- Reps, weight, RIR, set index
- References to User, Workout, Set, and optionally Session

### Session
- Workout session tracking
- Start/end times, optional notes
- References to User and Workout

## Development

```bash
# Run tests
npm run test

# Lint
npm run lint

# Format
npm run format
```

## Notes

- All IDs use MongoDB ObjectId
- Timestamps are automatically managed by TypeORM
- DTOs include comprehensive validation rules
- CORS is enabled for all origins (configure for production)
- Database synchronization is enabled (disable in production)
