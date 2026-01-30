from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from database import Base
import datetime

class ScanResult(Base):
    __tablename__ = "scan_results"

    id = Column(Integer, primary_key=True, index=True)
    input_content = Column(Text)
    scan_type = Column(String) # "url" or "email"
    score = Column(Float)
    threat_level = Column(String)
    explanation = Column(Text)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
