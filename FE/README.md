# Spy Cat Agency Frontend

A Next.js dashboard for managing spy cats in the Spy Cat Agency.

## Features

- **List Spy Cats**: View all active spy cats with their details
- **Add New Cats**: Create new spy cat profiles with name, experience, breed, and salary
- **Edit Salary**: Update individual cat salaries inline
- **Delete Cats**: Remove cats from the agency with confirmation
- **Error Handling**: Graceful error messages for API failures
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling and responsive design
- **Axios** - HTTP client for API calls

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend is running on `http://localhost:8000`

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

The frontend connects to the backend API through Next.js API rewrites configured in `next.config.js`. All API calls to `/api/*` are proxied to `http://localhost:8000/*`.

### Available Operations

- **GET /api/cats/** - Fetch all spy cats
- **POST /api/cats/** - Create a new spy cat
- **PUT /api/cats/{id}** - Update cat salary
- **DELETE /api/cats/{id}** - Delete a spy cat

## Project Structure

```
FE/
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── ErrorMessage.tsx     # Error display component
│   ├── SpyCatCard.tsx       # Individual cat card with edit/delete
│   ├── SpyCatForm.tsx       # Add new cat form
│   └── SuccessMessage.tsx   # Success message component
├── lib/
│   └── api.ts               # API service layer
└── Configuration files...
```

## Development

- The app uses TypeScript for type safety
- Tailwind CSS provides utility-first styling
- Components are modular and reusable
- Error handling is implemented throughout the application
- The UI is responsive and works on all screen sizes
