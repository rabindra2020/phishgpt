# PhishGPT: Explainable Phishing Detection

PhishGPT is a hybrid AI system designed to detect and explain phishing attempts in emails and URLs. It combines traditional Machine Learning markers with Large Language Models (LLMs) to provide human-readable feedback on threat indicators.

## Architecture

- **Backend**: FastAPI with Python 3.12. Core logic uses a custom `DetectionPipeline`.
- **Database**: SQLite for local scan history and threat pattern storage.
- **Frontend**: Next.js 14+ with Tailwind CSS and Framer Motion for a premium, responsive UI.
- **Detection Alpha**:
    - **ML Logic**: Heuristic and metadata analysis of URLs/Emails.
    - **LLM Logic**: Natural Language Explanation of suspicious phrases and structural anomalies.

## Setup Instructions

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. Create a `.env` file based on `.env.example` and add your `OPENAI_API_KEY`.
4. Run: `python main.py` (API starts at `http://localhost:8000`)

### Frontend
1. `cd frontend`
2. `npm install`
3. Run: `npm run dev` (Web app starts at `http://localhost:3000`)

## Key Features
- [x] Hybrid ML+LLM Pipeine
- [x] Explainable AI (XAI) feedback
- [x] Persistent Scan History
- [x] Visualization Dashboard
- [ ] Real-time API Integration (Gmail/Outlook) - *Coming soon*
- [ ] Multi-language Support - *Coming soon*
