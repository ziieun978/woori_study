import os
import cv2
from datetime import datetime
import schedule
import time

# 사진 캡쳐 간격 설정
interval_time = 5

def capture_images():
    save_dir = "04_data/captured_images"
    os.makedirs(save_dir, exist_ok=True)
    
    cap = cv2.VideoCapture(0)
    
    success, frame = cap.read()
    if success:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"{timestamp}.jpg")
        
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장되었습니다. => 경로 : {file_path}")
    else:
        print("카메라를 찾을 수 없습니다.")
    cap.release()
    
# 스케쥴러 설정
schedule.every(interval_time).seconds.do(capture_images)
print(f"{interval_time}초 간격으로 데이터를 수집합니다.")

# 스테쥴러 실행
while True:
    schedule.run_pending() # 설정된 작업을 실행
    time.sleep(1)