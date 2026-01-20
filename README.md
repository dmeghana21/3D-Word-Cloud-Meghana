# 3D Word Cloud - Interactive News Article Analyzer

A full-stack application that visualizes topics from news articles as an interactive 3D word cloud using React Three Fiber and FastAPI.

## Overview

Frontend: React + TypeScript + React Three Fiber (Three.js) - An interactive 3D visualization of article keywords with rotation, hover effects, and OrbitControls.

Backend: Python + FastAPI - Fetches articles, extracts text, performs keyword extraction using term frequency & stop-word filtering, and returns structured word cloud data.

## Features

- URL Input: Enter any article URL for analysis
- Text Extraction: Automatically crawls and extracts article content
- Keyword Extraction: Uses term-frequency weighting with stop-word filtering and normalized scores
- 3D Visualization: Fibonacci sphere layout with size/color based on keyword weight
- Interactive: Hover to highlight words, rotate with mouse, zoom with scroll
- Loading States: Visual feedback for API calls and errors

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- React Three Fiber (Three.js for React)
- react-three/drei (useful utilities)

### Backend
- FastAPI (Python web framework)
- BeautifulSoup4 (web scraping)
- Requests (HTTP client)

## Project Structure

```
3D-WORD-CLOUD-MEGHANA/
├── frontend/
│   ├── src/
│   │   ├── App.tsx                 # Main app component
│   │   ├── api.ts                  # Backend API calls
│   │   ├── main.tsx                # React entry point
│   │   ├── styles.css
│   │   └── components/
│   │       ├── UrlInput.tsx        # URL input form
│   │       ├── WordCloud3D.tsx     # 3D canvas component
│   │       └── Word.tsx            # Individual 3D word
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI app and endpoints
│   │   └── services/
│   │       ├── __init__.py
│   │       ├── extract.py          # Text extraction
│   │       └── keywords.py         # Keyword extraction
│   └── requirements.txt
├── setup.sh                         # Setup script
└── README.MD
```

## Quick Start

### 1. Clone and Setup

```bash
cd /path/to/project
chmod +x setup.sh
./setup.sh
```

This will:
- Create Python virtual environment and install backend dependencies
- Install frontend dependencies
- Start both frontend (port 5173) and backend (port 8000) servers concurrently using a single command


### 2. Manual Setup

Backend:
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Frontend (in another terminal):
```bash
cd frontend
npm install
npm run dev
```

### 3. Access the Application

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## API Endpoints

### POST /analyze
Analyzes a news article and extracts keywords.

Request:
```json
{
  "url": "https://example.com/article"
}
```

Response:
```json
{
  "items": [
    { "word": "keyword1", "weight": 0.95 },
    { "word": "keyword2", "weight": 0.87 }
  ]
}
```

## How It Works

1. User Input: Input field is pre-populated with example news article links for quick testing

2. Backend Processing:
   - Fetches HTML content from the URL
   - Extracts text using BeautifulSoup4
   - Cleans and tokenizes text
   - Applies term frequency to identify important keywords
   - Returns top 30 keywords with weights
3. 3D Visualization:
   - Keywords positioned on a Fibonacci sphere
   - Font size scales with keyword weight (importance)
   - Colors vary from blue (low weight) to red (high weight)
   - Smooth rotation animation
   - Interactive hover effects and camera controls

## Development

Building for production:
```bash
cd frontend && npm run build
```

## Dependencies

### Backend (Python 3.9+)
- fastapi==0.128.0
- uvicorn==0.39.0
- requests==2.32.5
- beautifulsoup4==4.14.3

### Frontend (Node 16+)
- react@^18.0.0
- @react-three/fiber@^8.13.0
- @react-three/drei@^9.88.0
- three@^0.156.0
- typescript@^5.0.0
- vite@^5.0.0

## Notes

- Text extraction is basic and optimized for typical articles
- Some websites may block automated crawling
- Keyword extraction uses term-frequency–based scoring with stop-word filtering
- The 3D visualization uses a Fibonacci sphere for even distribution
- All modern browsers supporting WebGL are supported
