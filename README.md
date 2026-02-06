
# MindSphere: Mental Health Resilience Hub

MindSphere is a mental health application that helps users track their mood, build resilience, and connect with a global community of users.

## Project Overview

This application combines:
- React frontend for user interface and visualizations
- Python backend for data analysis and mood detection

## Features

- Mood tracking and visualization
- Interactive mental health interventions
- Group mood pulse visualization
- Confetti celebrations for completed activities
- Resilience score tracking

## Getting Started

### Prerequisites

- Node.js and npm (for the React frontend)
- Python 3.7+ (for the backend analysis)
- Python packages: json, random, datetime (standard library)

### Running the Application

You need **two terminals**: one for the Python API and one for the React frontend.

1. **Terminal 1 – Start the Python emotion API (must stay running):**
```bash
cd src/python
pip install -r requirements.txt   # first time only
python main.py
```
Leave this running. You should see "Model loaded. API is ready." and then the server will keep running and listen on `http://127.0.0.1:8000`.

2. **Terminal 2 – Start the React frontend:**
```bash
npm install   # first time only
npm run dev
```
Open the URL shown (e.g. `http://localhost:5173`).

3. **Optional – Generate mock data with Python:**
```bash
cd src/python
python mood_analyzer.py
```
This will generate data files in the `src/data` directory that the frontend will use.

4. **Optional – Trigger confetti effects:**
```bash
python confetti_trigger.py
```

## Python-React Integration

The Python backend and React frontend communicate through JSON files:

1. Python scripts analyze content and generate mood data
2. Data is saved to JSON files in the `src/data` directory
3. React frontend reads these files to display visualizations

## For Python Developers

If you're primarily a Python developer, you can focus on enhancing:

- `mood_analyzer.py` - Improve sentiment analysis by adding TextBlob or VADER
- Create new Python scripts for more advanced analysis
- Add machine learning models for better mood prediction

## Future Enhancements

- Real-time sentiment analysis of user input
- Machine learning for personalized interventions
- Integration with external mental health resources
