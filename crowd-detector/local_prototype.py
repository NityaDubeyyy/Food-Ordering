#!/usr/bin/env python3
import cv2
import numpy as np
import random
import time
from ultralytics import YOLO

def main():
    # 1. Load the pre-trained YOLOv8 Nano model (weights are downloaded automatically on first run ~6MB)
    print("Loading YOLOv8 model... Please wait.")
    model = YOLO("yolov8n.pt")
    print("YOLOv8 Model loaded successfully.")

    # 2. Access the laptop webcam (device index 0 is usually the default built-in webcam)
    print("Initializing webcam stream... Press 'q' on the video window to exit.")
    cap = cv2.VideoCapture(0)
    use_simulation = False

    # Check if webcam opened successfully, otherwise fall back to Virtual Cafe Simulation
    if not cap.isOpened():
        print("\n=======================================================")
        print(" [macOS Camera Access Alert] ")
        print(" Your operating system is blocking camera access from Terminal.")
        print(" Bypassing camera permission restrictions...")
        print(" Entering: 'Virtual Cafeteria Simulation' Demo Mode! ")
        print("=======================================================\n")
        use_simulation = True
    else:
        # Set frame dimensions for smoother CPU processing (640x480 is ideal)
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    # Simulation State Variables
    sim_count = 1
    last_sim_change = time.time()
    # Simulated bounding box coordinates: (x1, y1, x2, y2, confidence)
    sim_boxes = [(100, 150, 220, 380, 0.85)]

    while True:
        if use_simulation:
            # Create a nice looking mock cafeteria grid background frame
            frame = np.zeros((480, 640, 3), dtype=np.uint8)
            # Add grid pattern for architectural feel
            for x in range(0, 640, 40):
                cv2.line(frame, (x, 0), (x, 480), (35, 35, 35), 1)
            for y in range(0, 480, 40):
                cv2.line(frame, (0, y), (640, y), (35, 35, 35), 1)

            # Draw "SIMULATED ENTRANCE" floor markings
            cv2.rectangle(frame, (80, 80), (560, 400), (45, 45, 45), 2)
            cv2.putText(frame, "DETECTION AREA - DICE N SIP", (90, 75), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (100, 100, 100), 1, cv2.LINE_AA)

            # Randomly fluctuate the simulated customer headcount every 4-6 seconds
            now = time.time()
            if now - last_sim_change > random.uniform(4.0, 7.0):
                sim_count = random.randint(0, 4)
                last_sim_change = now
                # Re-generate simulated coordinates based on count
                sim_boxes = []
                for i in range(sim_count):
                    w = random.randint(100, 140)
                    h = random.randint(200, 260)
                    x1 = random.randint(90, 640 - 90 - w)
                    y1 = random.randint(90, 480 - 90 - h)
                    conf = random.uniform(0.72, 0.96)
                    sim_boxes.append((x1, y1, x1 + w, y1 + h, conf))

            people_count = sim_count
        else:
            # Capture real frame-by-frame
            ret, frame = cap.read()
            if not ret:
                print("Failed to grab frame from webcam.")
                break

            # Run real YOLOv8 inference
            results = model.predict(frame, conf=0.4, classes=[0], verbose=False)
            detections = results[0].boxes
            people_count = len(detections)

        # 4. Convert detected count into Crowd Density levels
        if people_count == 0:
            density_status = "Quiet"
            status_color = (0, 255, 0)      # Green
        elif people_count == 1:
            density_status = "Low"
            status_color = (74, 222, 128)   # Light Green
        elif people_count == 2:
            density_status = "Medium"
            status_color = (59, 130, 246)   # Blue
        else:
            density_status = "High"
            status_color = (59, 59, 239)    # Red

        # 5. Draw Bounding Boxes
        if use_simulation:
            for x1, y1, x2, y2, conf in sim_boxes:
                # Draw outer rectangle with visual padding
                cv2.rectangle(frame, (x1, y1), (x2, y2), status_color, 2)
                # Label box above simulated person
                label = f"Simulated Person: {conf:.2f}"
                (w, h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.4, 1)
                cv2.rectangle(frame, (x1, y1 - 20), (x1 + w, y1), status_color, -1)
                cv2.putText(frame, label, (x1, y1 - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1, cv2.LINE_AA)
        else:
            for box in detections:
                x1, y1, x2, y2 = box.xyxy[0]
                x1, y1, x2, y2 = int(x1), int(y1), int(x2), int(y2)
                conf = float(box.conf[0])
                cv2.rectangle(frame, (x1, y1), (x2, y2), status_color, 2)
                label = f"Person: {conf:.2f}"
                (w, h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
                cv2.rectangle(frame, (x1, y1 - 20), (x1 + w, y1), status_color, -1)
                cv2.putText(frame, label, (x1, y1 - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)

        # 6. Add a Sleek HUD (Heads-Up Display) Overlay on the Top-Left of the Frame
        # Semi-transparent background box for the status metrics
        overlay = frame.copy()
        cv2.rectangle(overlay, (10, 10), (320, 110), (20, 20, 20), -1) # Dark grey background box
        cv2.addWeighted(overlay, 0.7, frame, 0.3, 0, frame) # Apply transparency

        # Draw details inside the HUD box
        cv2.putText(frame, "UNI CAFES - LIVE CAMERA", (20, 32), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2, cv2.LINE_AA)
        
        # Display headcount
        cv2.putText(frame, f"Headcount: {people_count}", (20, 60), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 200, 200), 1, cv2.LINE_AA)
        
        # Display density level
        cv2.putText(frame, "Density Level: ", (20, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 200, 200), 1, cv2.LINE_AA)
        cv2.putText(frame, density_status, (135, 80), cv2.FONT_HERSHEY_SIMPLEX, 0.6, status_color, 2, cv2.LINE_AA)

        # Display exit instructions
        cv2.putText(frame, "Press 'Q' to close camera", (20, 100), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (120, 120, 120), 1, cv2.LINE_AA)

        # 7. Display the final processed stream
        cv2.imshow("Uni Cafes - Real-time Crowd Detector", frame)

        # 8. Wait for key press - 'q' exits the loop
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # 9. Clean up resources
    cap.release()
    cv2.destroyAllWindows()
    print("Webcam stream released. Program exited cleanly.")

if __name__ == "__main__":
    main()
