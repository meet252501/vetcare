from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import Dict, List, Set
import json
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

class ConnectionManager:
    def __init__(self):
        # Global doctor status listeners
        self.status_connections: Set[WebSocket] = set()
        # Doctor queue listeners
        self.queue_connections: Set[WebSocket] = set()
        # Consult room connections: {appointment_id: Set[WebSocket]}
        self.room_connections: Dict[str, Set[WebSocket]] = {}

    async def connect_status(self, websocket: WebSocket):
        await websocket.accept()
        self.status_connections.add(websocket)

    def disconnect_status(self, websocket: WebSocket):
        self.status_connections.discard(websocket)

    async def broadcast_doctor_status(self, doctor_id: str, is_active: bool, doctor_name: str = ""):
        message = json.dumps({
            "type": "doctor_status",
            "doctor_id": doctor_id,
            "doctor_name": doctor_name,
            "is_active": is_active
        })
        disconnected = set()
        for ws in self.status_connections:
            try:
                await ws.send_text(message)
            except Exception:
                disconnected.add(ws)
        self.status_connections -= disconnected

    async def connect_queue(self, websocket: WebSocket):
        await websocket.accept()
        self.queue_connections.add(websocket)

    def disconnect_queue(self, websocket: WebSocket):
        self.queue_connections.discard(websocket)

    async def broadcast_queue_update(self, event_type: str, case_data: dict):
        message = json.dumps({
            "type": "queue_update",
            "event": event_type,  # 'new_case', 'case_accepted', 'case_closed'
            "case": case_data
        })
        disconnected = set()
        for ws in self.queue_connections:
            try:
                await ws.send_text(message)
            except Exception:
                disconnected.add(ws)
        self.queue_connections -= disconnected

    async def connect_room(self, appointment_id: str, websocket: WebSocket):
        await websocket.accept()
        if appointment_id not in self.room_connections:
            self.room_connections[appointment_id] = set()
        self.room_connections[appointment_id].add(websocket)

    def disconnect_room(self, appointment_id: str, websocket: WebSocket):
        if appointment_id in self.room_connections:
            self.room_connections[appointment_id].discard(websocket)
            if not self.room_connections[appointment_id]:
                del self.room_connections[appointment_id]

    async def broadcast_to_room(self, appointment_id: str, message: dict):
        if appointment_id not in self.room_connections:
            return
        payload = json.dumps(message)
        disconnected = set()
        for ws in self.room_connections[appointment_id]:
            try:
                await ws.send_text(payload)
            except Exception:
                disconnected.add(ws)
        if appointment_id in self.room_connections:
            self.room_connections[appointment_id] -= disconnected

manager = ConnectionManager()

@router.websocket("/ws/doctor-status")
async def websocket_doctor_status(websocket: WebSocket):
    await manager.connect_status(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo or handle ping
            await websocket.send_text(json.dumps({"type": "pong", "data": data}))
    except WebSocketDisconnect:
        manager.disconnect_status(websocket)
    except Exception:
        manager.disconnect_status(websocket)

@router.websocket("/ws/queue")
async def websocket_queue(websocket: WebSocket):
    await manager.connect_queue(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await websocket.send_text(json.dumps({"type": "pong", "data": data}))
    except WebSocketDisconnect:
        manager.disconnect_queue(websocket)
    except Exception:
        manager.disconnect_queue(websocket)

@router.websocket("/ws/chat/{appointment_id}")
async def websocket_chat(websocket: WebSocket, appointment_id: str):
    await manager.connect_room(appointment_id, websocket)
    try:
        while True:
            data_text = await websocket.receive_text()
            try:
                msg_data = json.loads(data_text)
            except Exception:
                msg_data = {"text": data_text}
            # Broadcast to all participants in this consult room
            await manager.broadcast_to_room(appointment_id, msg_data)
    except WebSocketDisconnect:
        manager.disconnect_room(appointment_id, websocket)
    except Exception:
        manager.disconnect_room(appointment_id, websocket)
