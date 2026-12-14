# 거리 기반 상태 분류
    # 입력 영상은 자유롭게 
    # 거리는 자유롭게 설정
    # 기본 상태는 Danger, Warning, Safe + @
    # 영상이 아닌 터미널에서 상태가 출력되도록 해주세요
    
from ultralytics import solutions
import cv2

cap = cv2.VideoCapture("05__yolo/02_advance/people_test.mp4")

distance = solutions.DistanceCalculation(
    model = "yolo11n.pt",
    show=False
)
cv2.namedWindow("DISTANCE", cv2.WINDOW_NORMAL)
cv2.setMouseCallback("DISTANCE", distance.mouse_event_for_distance)

while cap.isOpened:
    success, frame = cap.read()
    if not success:
        print("프레임 읽기 실패")
        break
    
    results = distance.process(frame)
    
    pixel_distance = results.pixels_distance
    # print(pixel_distance)
    
    cv2.imshow("DISTANCE", results.plot_im)
    
    if cv2.waitKey(1) & 0xFF == ord('q'):
        print("q 키를 눌러서 종료")
        break
    
    if pixel_distance is None or pixel_distance == 0:
        print("[거리] ----px [상태] 입력 안됨")
        continue
    
    if pixel_distance >= 800:
        status = "Safe"
        
    elif pixel_distance >= 400:
        status = "Warning"     
    else:
        status = "DANGER"
        
    print(f"[거리] {pixel_distance}px [상태] {status}")

cap.release()
cv2.destroyAllWindows()