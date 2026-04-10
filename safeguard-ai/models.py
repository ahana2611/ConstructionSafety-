from sqlalchemy import Column, Integer, String, DateTime, Float
from datetime import datetime
from database import Base

class Worker(Base):
    __tablename__ = "workers"
    id = Column(Integer, primary_key=True, index=True)
    worker_id = Column(String, unique=True)
    name = Column(String)
    role = Column(String)
    compliance_score = Column(Float, default=100.0)
    last_seen_zone = Column(String, default="Entry Gate")

class Violation(Base):
    __tablename__ = "violations"
    id = Column(Integer, primary_key=True, index=True)
    worker_id = Column(String)
    zone = Column(String)
    violation_type = Column(String)
    severity = Column(String, default="Medium")
    camera_id = Column(String)
    confidence = Column(Float, default=0.0)
    status = Column(String, default="pending")
    timestamp = Column(DateTime, default=datetime.utcnow)