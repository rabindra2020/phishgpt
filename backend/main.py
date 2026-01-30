from fastapi import FastAPI, HTTPException, Depends
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from schemas import ScanRequest, ScanResponse, BatchScanRequest, BatchScanResponse
from engine.detector import DetectionPipeline
from database import engine, Base, get_db
from models import ScanResult
from sqlalchemy.orm import Session
import os
from dotenv import load_dotenv

load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="PhishGPT API")
pipeline = DetectionPipeline(openai_api_key=os.getenv("OPENAI_API_KEY"))

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to PhishGPT API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/scan", response_model=ScanResponse)
async def scan_item(request: ScanRequest, db: Session = Depends(get_db)):
    if request.type == "url":
        result = await pipeline.scan_url(request.content)
    elif request.type == "email":
        result = await pipeline.scan_email(request.content)
    else:
        raise HTTPException(status_code=400, detail="Invalid scan type. Use 'url' or 'email'.")
    
    # Save to database
    db_result = ScanResult(
        input_content=result["input"],
        scan_type=result["type"],
        score=result["score"],
        threat_level=result["threat_level"],
        explanation=result["explanation"]
    )
    db.add(db_result)
    db.commit()
    db.refresh(db_result)
    
    return result

@app.get("/history", response_model=List[ScanResponse])
async def get_history(limit: int = 10, db: Session = Depends(get_db)):
    history = db.query(ScanResult).order_by(ScanResult.timestamp.desc()).limit(limit).all()
    # Convert models to response format if necessary, though they largely match
    return [
        {
            "input": h.input_content,
            "type": h.scan_type,
            "score": h.score,
            "threat_level": h.threat_level,
            "explanation": h.explanation
        }
        for h in history
    ]

@app.post("/batch-scan", response_model=BatchScanResponse)
async def batch_scan(request: BatchScanRequest):
    results = []
    for item in request.items:
        if item.type == "url":
            res = await pipeline.scan_url(item.content)
        elif item.type == "email":
            res = await pipeline.scan_email(item.content)
        else:
            continue
        results.append(res)
    return {"results": results}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
