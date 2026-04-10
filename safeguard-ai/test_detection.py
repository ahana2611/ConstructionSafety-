from ultralytics import YOLO
import cv2

# Point to the downloaded weights
model = YOLO("yolov8n.pt")

# Test on your WEBCAM (press Q to quit)
cap = cv2.VideoCapture(0)

print("Camera opened. You should see bounding boxes.")
print("Press Q to quit.")

while True:
    ret, frame = cap.read()
    if not ret:
        break

    results = model(frame, conf=0.4, verbose=False)[0]

    # Draw boxes and print detections to terminal
    for box in results.boxes:
        class_name = model.names[int(box.cls)]
        confidence = float(box.conf)
        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())

        # Color: RED for violations, GREEN for compliant
        color = (0, 0, 255) if "NO-" in class_name else (0, 255, 0)
        cv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)
        cv2.putText(frame, f"{class_name} {confidence:.2f}",
                    (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

        print(f"Detected: {class_name} | Confidence: {confidence:.2f}")

    cv2.imshow("SafeGuard AI - PPE Detection Test", frame)

    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
print("Done.")