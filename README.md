# Spur AI Live Chat Agent

This is a full-stack mini AI support agent for a live chat widget, built as a take-home assignment.

## Architecture Overview
- **Backend**: Node.js + Express + TypeScript, Prisma ORM (PostgreSQL), Zod (Validation), OpenAI SDK.
    - Uses a layered architecture: Routes -> Controllers -> Services -> Repositories.
- **Frontend**: React + Vite + TypeScript, Vanilla CSS Modules.
    - Custom hooks (`useChat`) for state management and API interactions.
    - Modern and highly polished UI using Glassmorphism and CSS animations.

## Setup Instructions

### Prerequisites
- Node.js (v20+)
- PostgreSQL Database
- OpenAI API Key

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `backend/.env` and set your `DATABASE_URL` and `OPENAI_API_KEY`.
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/spurchat"
   OPENAI_API_KEY="sk-..."
   ```
4. Run Database Migrations:
   ```bash
   npm run db:push
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173 in your browser.

## LLM Notes
- Provider: OpenAI (gpt-4o-mini).
- The prompt is configured in `backend/src/constant/promptConstant.ts` and injects dummy store knowledge regarding shipping, returns, and support hours.
- For cost control, we cap `max_tokens` at 150 and only send the last 10 messages of the conversation history to the LLM.

## Trade-offs & "If I had more time..."
- **Real-time Updates**: I would use WebSockets (Socket.io) instead of simple HTTP polling for a more responsive chat experience, especially if human agents need to take over.
- **Advanced State Management**: Integrate React Query or Redux if the application scales.
- **Testing**: Add Jest/Supertest for backend unit testing and React Testing Library for frontend components.
- **Rate Limiting**: Implement express-rate-limit to prevent abuse of the LLM endpoints.
