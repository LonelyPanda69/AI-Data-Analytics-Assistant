# InsightAI – AI Data Analytics Assistant

InsightAI is a personal project I'm building to explore how AI can be used to analyse datasets and make data easier to understand. Users can upload CSV files, preview their data, view key statistics and generate AI-powered insights using Google's Gemini API.

**Live Demo:** https://insightai-peach-one.vercel.app

## Current Features

- Upload and import CSV datasets.
- Preview uploaded data in a table.
- Automatically calculate total, average and highest sales.
- Display sales data using interactive charts.
- Connect the React frontend to a Node.js and Express backend.
- Generate AI-powered analysis, including key trends, unusual observations and business recommendations using Gemini.
- Display AI-generated reports with Markdown formatting.
- Implement loading indicators and error handling during analysis.

## Screenshots

### Dashboard

![InsightAI Dashboard](screenshots/dashboard.png)

### AI Insights

![AI-generated Insights](screenshots/ai-insights.png)

## Technologies Used

**Frontend**

- React (Vite)
- JavaScript
- Recharts
- Papa Parse
- React Markdown
- Lucide React

**Backend**

- Node.js
- Express.js
- Google Gemini API
- REST API

**Deployment & Tools**

- Vercel (Frontend)
- Render (Backend)
- Git and GitHub

## What I've Learned

- Building a full-stack application using React and Node.js.
- Creating backend API endpoints with Express.
- Connecting frontend and backend through HTTP requests.
- Integrating an external AI API using Google's Gemini SDK.
- Processing and validating CSV data.
- Using environment variables to protect API keys.
- Managing asynchronous requests, loading states and errors.
- Deploying a full-stack application using Vercel and Render.
- Managing code changes and project progress with Git and GitHub.

## Challenges & Improvements

One of the main challenges was the response time when generating AI insights. Initial Gemini requests were taking considerably longer than expected, so I worked on improving the API request and reducing unnecessary processing.

I also encountered challenges connecting the deployed frontend and backend. This involved configuring environment variables, setting up the deployment services and making sure the application worked outside my local development environment.

Another area I worked on was improving how AI-generated reports are displayed, including Markdown formatting and loading indicators to make the application easier to use.

## Running Locally

**1. Clone the repository**

```bash
git clone https://github.com/LonelyPanda69/AI-Data-Analytics-Assistant.git
cd AI-Data-Analytics-Assistant
```

**2. Install and run the frontend**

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
npm start
```

The frontend runs at `http://localhost:5173` and the backend runs at `http://localhost:5000`.

## Future Improvements

- Implement streaming AI responses.
- Support different types of datasets and CSV column structures.
- Expand data visualisations and analytics.
- Allow users to export AI-generated reports.
- Explore additional AI-powered data analysis features.

## Project Status

InsightAI is an ongoing personal project that I'm continuing to develop. The core features are currently working and the application has been deployed online, but there are still areas I'd like to improve and expand as I learn more about full-stack development and AI integration.

## About

This is an ongoing personal project where I'm developing practical skills in full-stack development, API integration, data processing and AI-powered applications.
