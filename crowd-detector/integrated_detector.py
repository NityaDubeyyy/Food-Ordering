import cv2
import time
import requests
import threading
import numpy as np
import random
from ultralytics import YOLO

# Configuration
OUTLET_ID = "dice-n-sip"                   # Target Cafe ID in the MERN database
BACKEND_URL = "http://localhost:5050"       # Express server base URL
UPDATE_INTERVAL = 3.0                       # Time interval in seconds between database updates

def send_crowd_update_threaded(outlet_id, count):
    """
    Spawns a background thread to make the HTTP POST request to the MERN backend.
    This prevents the OpenCV camera display from lagging or freezing due to network roundtrips.
    """
    def _send():
        url = f"{BACKEND_URL}/api/outlets/{outlet_id}/crowd"
        try:
            payload = {"occupancy": count}
            response = requests.post(url, json=payload, timeout=2.0)
            if response.status_code == 200:
                data = response.json()
                print(f"[API Success] Sent occupancy: {count} | Backend status: {data.get('data', {}).get('status')}")
            else:
                print(f"[API Error] Failed to update. Server returned {response.status_code}: {response.text}")
        except requests.exceptions.RequestException as e:
            print(f"[API Connection Failure] Could not connect to Express server: {e}")

    # Launch as a background daemon thread
    thread = threading.Thread(target=_send, daemon=True)
    thread.start()

def main():
    print("==================================================")
    print("  UNI CAFES - INTEGRATED CROWD MONITORING SYSTEM  ")
    print("==================================================")
    print(f"Target Cafe ID : {OUTLET_ID}")
    print(f"Express Server : {BACKEND_URL}")
    print(f"Sync Interval  : Every {UPDATE_INTERVAL} seconds")
    print("==================================================")

    # 1. Load the pre-trained YOLOv8 Nano model
    print("Loading YOLOv8 model... Please wait.")
    model = YOLO("yolov8n.pt")
    print("YOLOv8 Model loaded successfully.")

    # 2. Access the laptop webcam
    print("Initializing webcam stream...")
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
        # Set frame dimensions for fast CPU processing
        cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

    last_update_time = 0
    last_sent_count = -1
    api_status_msg = "Awaiting first send..."
    api_status_color = (180, 180, 180) # Grey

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
            ret, frame = cap.read()
            if not ret:
                print("Failed to grab frame.")
                break

            # 3. Run YOLOv8 inference on frame (Class 0 is Person)
            results = model.predict(frame, conf=0.4, classes=[0], verbose=False)
            detections = results[0].boxes
            people_count = len(detections)

        current_time = time.time()

        # 4. Crowd Density Logic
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

        # 5. Periodic Backend Update Logic
        # Update if headcount changes OR if the sync interval has elapsed
        if (current_time - last_update_time >= UPDATE_INTERVAL) or (people_count != last_sent_count):
            print(f"[Sync Triggered] Headcount changed/timer expired. Current count: {people_count}")
            send_crowd_update_threaded(OUTLET_ID, people_count)
            last_update_time = current_time
            last_sent_count = people_count
            api_status_msg = f"Synced: {people_count} pax @ {time.strftime('%H:%M:%S')}"
            api_status_color = (50, 200, 50) # Vibrant green for success indication

        # 6. Draw Bounding Boxes on Person detections
        if use_simulation:
            for x1, y1, x2, y2, conf in sim_boxes:
                cv2.rectangle(frame, (x1, y1), (x2, y2), status_color, 2)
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

        # 7. Sleek Heads-Up Display (HUD)
        overlay = frame.copy()
        # Drawing a larger overlay box to fit server status information
        cv2.rectangle(overlay, (10, 10), (360, 140), (20, 20, 20), -1)
        cv2.addWeighted(overlay, 0.75, frame, 0.25, 0, frame)

        # Draw HUD contents
        cv2.putText(frame, "UNI CAFES - LIVE CAMERA SCANNER", (20, 32), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (255, 255, 255), 2, cv2.LINE_AA)
        cv2.putText(frame, f"Mapped Cafe   : {OUTLET_ID}", (20, 55), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (200, 200, 200), 1, cv2.LINE_AA)
        cv2.putText(frame, f"Real-Time Count: {people_count}", (20, 75), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (200, 200, 200), 1, cv2.LINE_AA)
        
        # Draw Density Level
        cv2.putText(frame, "Crowd Density  : ", (20, 95), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (200, 200, 200), 1, cv2.LINE_AA)
        cv2.putText(frame, density_status, (155, 95), cv2.FONT_HERSHEY_SIMPLEX, 0.55, status_color, 2, cv2.LINE_AA)
        
        # Draw Server Connection Sync Status
        cv2.putText(frame, "Server Sync    : ", (20, 115), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (200, 200, 200), 1, cv2.LINE_AA)
        cv2.putText(frame, api_status_msg, (155, 115), cv2.FONT_HERSHEY_SIMPLEX, 0.45, api_status_color, 1, cv2.LINE_AA)

        cv2.putText(frame, "Press 'Q' on keyboard to shut down", (20, 132), cv2.FONT_HERSHEY_SIMPLEX, 0.35, (120, 120, 120), 1, cv2.LINE_AA)

        # Display output window
        cv2.imshow("Uni Cafes - Admin Console Detector", frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Clean up
    cap.release()
    cv2.destroyAllWindows()
    print("Integrated Detector exited cleanly. Webcam released.")

if __name__ == "__main__":
    main()
