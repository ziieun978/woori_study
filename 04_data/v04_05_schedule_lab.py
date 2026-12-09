# 상황 : 고객사마다 다른 데이터 수집 일정에 맞추어 스케쥴링해보세요
import os
import cv2
from datetime import datetime
import schedule
import time

def capture_images():
    save_dir = "04_data/captured_images_co1"
    os.makedirs(save_dir, exist_ok=True)
    cap = cv2.VideoCapture(0)
    success, frame = cap.read()
    if success:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"{timestamp}.jpg")
        
        cv2.imwrite(file_path, frame)
        print(f"사진 저장완료 => 경로: {file_path}")
    else:
        print("카메라 연결 실패")
    cap.release()
    
def print_text():
    print(f"텍스트입니다{datetime.now()}")
    
schedule1 = schedule.Scheduler()
schedule1.every(5).seconds.do(capture_images)

schedule2 = schedule.Scheduler()
schedule2.every(9).seconds.do(print_text)

while True:
    schedule1.run_pending()
    schedule2.run_pending()
    time.sleep(1)

