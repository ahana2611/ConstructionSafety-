from fastapi import FastAPI, Depends, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import json

from database import engine, get_db, Base
from models import Worker, Violation

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            await connection.send_text(json.dumps(message))

manager = ConnectionManager()

# REST endpoints
@app.get("/workers")
def get_workers(db: Session = Depends(get_db)):
    return db.query(Worker).all()

@app.get("/violations")
def get_violations(db: Session = Depends(get_db)):
    return db.query(Violation).order_by(Violation.timestamp.desc()).all()

@app.post("/violations")
async def create_violation(data: dict, db: Session = Depends(get_db)):
    v = Violation(**data, timestamp=datetime.utcnow())
    db.add(v)
    db.commit()
    db.refresh(v)
    await manager.broadcast({"type": "new_violation", "data": data})
    return v

@app.get("/dashboard/stats")
def get_stats(db: Session = Depends(get_db)):
    total = db.query(Worker).count()
    violations_today = db.query(Violation).filter(
        Violation.timestamp >= datetime.utcnow().date()
    ).count()
    return {
        "total_workers": total,
        "violations_today": violations_today,
        "compliance_pct": 87,
    }

# WebSocket endpoint
@app.websocket("/ws/alerts")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)