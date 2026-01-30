from pydantic import BaseModel
from typing import Optional, List

class ScanRequest(BaseModel):
    content: str
    type: str # "url" or "email"

class ScanResponse(BaseModel):
    input: str
    type: str
    score: float
    explanation: str
    threat_level: str

class BatchScanRequest(BaseModel):
    items: List[ScanRequest]

class BatchScanResponse(BaseModel):
    results: List[ScanResponse]
