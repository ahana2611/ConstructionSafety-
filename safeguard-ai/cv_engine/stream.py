import cv2
import time
from detector import PPEDetector

# ─── CONFIG ───────────────────────────────────────────────
# For a VIDEO FILE (easiest to test first):
SOURCE = 0

# For a WEBCAM (built-in laptop camera):
# SOURCE = 0

# For a real IP/RTSP camera:
# SOURCE = "rtsp://username:password@192.168.1.100:554/stream"

CAMERA_ID = "CAM-01"
ZONE = "Zone A"

SEND_INTERVAL = 3   # seconds between sending violations (avoid spam)
DISPLAY = True       # set False if running headless (no screen)
# ──────────────────────────────────────────────────────────


def run_stream():
    detector = PPEDetector(model_path="yolov8n.pt")
    # Once you have Roboflow weights, replace with:
    # detector = PPEDetector(model_path="cv_engine/best.pt")

    cap = cv2.VideoCapture(SOURCE)

    if not cap.isOpened():
        print(f"ERROR: Could not open source: {SOURCE}")
        print("Try SOURCE = 0 for webcam, or provide a valid video file path")
        return

    print(f"Stream started — source: {SOURCE}")
    last_sent = 0

    while True:
        ret, frame = cap.read()

        if not ret:
            print("Stream ended or frame read failed.")
            break

        # Run detection
        annotated_frame, violations = detector.detect(frame, CAMERA_ID, ZONE)

        # Send violations to backend (throttled)
        if violations and (time.time() - last_sent) > SEND_INTERVAL:
            detector.send_violations(violations)
            last_sent = time.time()

        # Show live window
        if DISPLAY:
            cv2.imshow(f"SafeGuard AI — {CAMERA_ID} — {ZONE}", annotated_frame)
            if cv2.waitKey(1) & 0xFF == ord('q'):
                print("Stopped by user.")
                break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    run_stream()