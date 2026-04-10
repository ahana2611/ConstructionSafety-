from ultralytics import YOLO
import cv2
import requests
import numpy as np
from datetime import datetime

# Violation class names from the Roboflow PPE model
VIOLATION_CLASSES = ["NO-Hardhat", "NO-Safety Vest", "NO-Mask", "person"]
SAFE_CLASSES = ["Hardhat", "Safety Vest", "Mask", "Person"]

SEVERITY_MAP = {
    "NO-Hardhat": "High",
    "NO-Safety Vest": "Medium",
    "NO-Mask": "Low",
}

BACKEND_URL = "http://localhost:8000/violations"


class PPEDetector:
    def __init__(self, model_path="yolov8n.pt"):
        """
        model_path: use "yolov8n.pt" for generic model (auto-downloads)
                    or path to your Roboflow fine-tuned best.pt
        """
        print(f"Loading model: {model_path}")
        self.model = YOLO(model_path)
        print("Model loaded successfully")

    def detect(self, frame, camera_id="CAM-01", zone="Unknown"):
        """
        Run inference on a single frame.
        Returns list of violations detected.
        """
        results = self.model(frame, conf=0.5, verbose=False)[0]
        violations = []

        for box in results.boxes:
            class_id = int(box.cls)
            class_name = self.model.names[class_id]
            confidence = float(box.conf)
            bbox = box.xyxy[0].tolist()  # [x1, y1, x2, y2]

            if class_name in VIOLATION_CLASSES:
                violation = {
                    "worker_id": f"W-{camera_id[-2:]}",  # rough worker ID
                    "zone": zone,
                    "violation_type": class_name,
                    "severity": SEVERITY_MAP.get(class_name, "Medium"),
                    "camera_id": camera_id,
                    "confidence": round(confidence, 3),
                    "status": "pending",
                }
                violations.append(violation)

                # Draw RED box on frame for violations
                x1, y1, x2, y2 = map(int, bbox)
                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 0, 255), 2)
                label = f"{class_name} {confidence:.2f}"
                cv2.putText(frame, label, (x1, y1 - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)

            elif class_name in SAFE_CLASSES:
                # Draw GREEN box for compliant workers
                x1, y1, x2, y2 = map(int, bbox)
                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(frame, class_name, (x1, y1 - 10),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 1)

        return frame, violations

    def send_violations(self, violations):
        """Send detected violations to FastAPI backend."""
        for v in violations:
            try:
                requests.post(BACKEND_URL, json=v, timeout=2)
                print(f"[SENT] {v['violation_type']} in {v['zone']}")
            except Exception as e:
                print(f"[ERROR] Could not send violation: {e}")