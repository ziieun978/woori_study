import os
from dotenv import load_dotenv
from ultralytics import solutions
import cv2

# .env 파일에서 민감 정보 불러오기
load_dotenv()

# 1. 비디오 경로 설정
cap = cv2.VideoCapture("https://strm4.spatic.go.kr/live/344.stream/playlist.m3u8")

# 2. 이메일 정보 설정
from_email = os.getenv("GMAIL_FROM")
password = os.getenv("GMAIL_APP_PASSWORD")
to_email = os.getenv("ALARM_TO_EMAIL")

if not all([from_email, password, to_email]):
    raise SystemExit(".env에 GMAIL_FROM, GMAIL_APP_PASSWORD, ALARM_TO_EMAIL 값을 설정해주세요.")

# 3. 모델 로드
google_alarm = solutions.SecurityAlarm(
    model="yolo11n.pt",
    classes=[2],
    records=2,
    
)
# 4. SMTP 서버 인증
google_alarm.authenticate(from_email, password, to_email)

# 5. 비디오 프레임 처리
while cap.isOpened():
    success, frame = cap.read()
    if not success:
        print("프레임 읽기 실패")
        break
    
    # 성공했을때
    results = google_alarm(frame)
    
    # 윈도우 창 생성
    cv2.imshow("ALARM",results.plot_im)
    
    # q키를 눌러서 종료
    if cv2.waitKey(1) == ord('q'):
        print("q키를 눌러서 종료합니다")
        break
    
# 6. 자원 해제
cap.release()
cv2.destroyAllWindows()