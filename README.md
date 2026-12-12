InsightAI – Data Analytics Assistant

InsightAI is a personal project I'm building to explore how AI can be used to analyse datasets and make data easier to understand. Where my goal is to allow users to upload CSV files, view their data, and eventually use AI to identify trends, patterns and useful insights.

## Current Features

- Upload and import CSV datasets.
- Preview uploaded data in a table.
- Automatically calculate total, average and highest sales.
- Display sales data using a chart.
- React frontend connected to a Node.js and Express backend.

## Technologies Used

- React (Vite)
- JavaScript
- Node.js
- Express.js
- Recharts
- Papa Parse
- Lucide React

## Running Locally

**1. Clone the repository**

```bash
git clone https://github.com/LonelyPanda69/AI-Data-Analytics-Assistant.git
```

**2. Install frontend dependencies**

```bash
cd client
npm install
npm run dev
```

**3. Start the backend**

Open another terminal:

```bash
cd server
npm install
node server.js
```

The frontend runs at `http://localhost:5173` and the backend runs at `http://localhost:5000`.

## Future Improvements

- Integrate Gemini AI to generate insights from uploaded datasets.
- Identify trends and unusual patterns in data.
- Generate AI-powered business recommendations.
- Support different types of datasets.

## About

This is an ongoing personal project where I'm developing my skills in full-stack development, API integration and AI-powered applications.
