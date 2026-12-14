# from ultralytics import YOLO
# 동영상 
# model = YOLO("yolo11n.pt")

# model(
#     "05__yolo/01_basic/15370450_1080_1920_24fps.mp4",  
#     save=True,
# )

import cv2

# 1. CCTV 스트림 주소
stream_url = "https://strm4.spatic.go.kr/live/344.stream/playlist.m3u8"
cap = cv2.VideoCapture(stream_url)

# 2. 실시간 프레임 처리
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        print("CCTV URL을 확인해주세요.")
        break
    
    cv2.imshow("CCTV", frame)
    
    # 2-1 'q'키를 눌러서 종료
    if cv2.waitKey(1) & 0xFF == ord('q'):
        print("q키를 눌러서 종료")
        break
    
# 3. 자원 해제
cap.release()
cv2.destroyAllWindows()