# Spur AI Live Chat Agent

This is a full-stack mini AI support agent for a live chat widget.

## Architecture Overview
- **Backend**: Node.js + Express + TypeScript, Prisma ORM (PostgreSQL), Zod (Validation), Google Gemini SDK.
    - Uses a layered architecture: Routes -> Controllers -> Services -> Repositories.
- **Frontend**: React + Vite + TypeScript, Vanilla CSS Modules.
    - Custom hooks (useChat) for state management and API interactions.
    - Modern and highly polished UI using Glassmorphism, CSS animations, and interactive suggestion chips.

## Setup Instructions

### Prerequisites
- Node.js (v20+)
- PostgreSQL Database
- Google Gemini API Key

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
   Create a `backend/.env` file based on the provided `.env.example`.
   ```env
   PORT=3001
   DATABASE_URL="postgresql://user:password@localhost:5432/spurchat"
   GEMINI_API_KEY="AIza..."
   ```
4. Run Database Migrations:
   ```bash
   npx prisma db push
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
- Provider: Google Gemini (gemini-2.5-flash).
- The prompt is configured in `backend/src/constant/promptConstant.ts` and injects store knowledge regarding shipping, returns, and support hours.
- For cost control, we cap `maxOutputTokens` at 150 and only send the last 10 messages of the conversation history to the LLM.
- Proper error handling gracefully catches 429 Rate Limit errors and returns a friendly message to the user instead of raw API errors.

## Trade-offs & Future Improvements
- **Real-time Updates**: I would use WebSockets (Socket.io) instead of simple HTTP requests for a more responsive chat experience, especially if human agents need to take over.
- **Advanced State Management**: Integrate React Query or Redux if the application scales.
- **Testing**: Add Jest/Supertest for backend unit testing and React Testing Library for frontend components.
- **Rate Limiting**: Implement express-rate-limit to prevent abuse of the LLM endpoints.
