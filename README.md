# Retro Tool

A collaborative retrospective platform built with React, TypeScript, and Vite.

## Features

- Real-time collaboration for agile retrospectives
- Serverless architecture with Vercel deployment
- Modern React 18+ with TypeScript 5.3+
- Tailwind CSS for styling
- Redis-based session management with Vercel KV

## Tech Stack

- **Frontend**: React 18.2+, TypeScript 5.3+, Vite 5.0+, Tailwind CSS 3.4+
- **Backend**: Vercel Edge Functions
- **Database**: Vercel KV (Redis)
- **Real-time**: Ably Realtime
- **Testing**: Vitest, Playwright

## Setup

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking
- `npm run test` - Run unit tests with Vitest
- `npm run test:e2e` - Run E2E tests with Playwright

## Project Structure

```
retro-tool/
├── api/              # Serverless functions
├── src/
│   ├── components/   # React components
│   ├── pages/        # Page components
│   ├── context/      # React Context providers
│   ├── hooks/        # Custom React hooks
│   ├── services/     # API service layer
│   ├── types/        # TypeScript type definitions
│   ├── utils/        # Utility functions
│   └── styles/       # Global styles
├── tests/
│   ├── unit/         # Unit tests
│   ├── integration/  # Integration tests
│   └── e2e/          # E2E tests
└── public/           # Static assets
```

## Deployment

This project is configured for automatic deployment to Vercel:

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Push to main branch to trigger deployment

## License

Private - All rights reserved
