# InsightAI – Data Analytics Assistant

InsightAI is a personal project I'm building to explore how AI can be used to analyse datasets and make data easier to understand. Users can upload CSV files, preview their data, view key statistics and generate AI-powered insights using Google's Gemini API.

## Current Features

- Upload and import CSV datasets.
- Preview uploaded data in a table.
- Automatically calculate total, average and highest sales.
- Display sales data using charts.
- Connect the React frontend to a Node.js and Express backend.
- Generate AI-powered analysis, including key trends, unusual observations and business recommendations using Gemini.

## Technologies Used

- React (Vite)
- JavaScript
- Node.js
- Express.js
- Google Gemini API
- Recharts
- Papa Parse
- Lucide React
- Git and GitHub

## What I've Learned

- Building a full-stack application using React and Node.js.
- Creating backend API endpoints with Express.
- Connecting frontend and backend through HTTP requests.
- Integrating an external AI API using Google's Gemini SDK.
- Processing and validating CSV data.
- Using environment variables to protect API keys.
- Managing code changes and project progress with Git and GitHub.

## Challenges & Improvements

One of the main challenges I've encountered is the response time when generating AI insights. Statistical calculations are processed quickly, but Gemini can take considerably longer to return its analysis.

I'm currently investigating ways to improve response times and make the application more responsive.

Other areas I'm working to improve include AI response formatting, supporting different CSV structures and expanding the analytics features.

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

**Note:** Create a `server/.env` file and add your own Gemini API key as `GEMINI_API_KEY`. Never commit your actual API key to GitHub.

## Future Improvements

- Improve Gemini response times.
- Implement streaming AI responses.
- Improve AI-generated report formatting.
- Support different types of datasets and CSV column structures.
- Expand data visualisations and analytics.
- Deploy the application online.

## About

This is an ongoing personal project where I'm developing practical skills in full-stack development, API integration, data processing and AI-powered applications.
