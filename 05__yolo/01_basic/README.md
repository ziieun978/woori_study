# 05-1. YOLO 기초

## 1. YOLO란?
- **Y**ou **O**nly **L**ook **O**nce: 이미지를 한 번만 보고 물체의 위치와 종류를 찾는 실시간 객체 탐지 모델
- `ultralytics` 라이브러리로 몇 줄이면 사용 가능

```bash
pip install ultralytics
```

### 기본 흐름 (모든 예제 공통)
```python
from ultralytics import YOLO
import cv2

model = YOLO("yolo11n.pt")            # 1. 모델 로드 (없으면 자동 다운로드)
results = model("이미지 경로")          # 2. 추론
result_image = results[0].plot()      # 3. 결과를 그림으로 (박스·라벨 그려진 이미지)
cv2.imwrite("결과.jpg", result_image)  # 4. 저장
```
- `results`는 **리스트** → 이미지 1장이면 `results[0]`

## 2. 작업(Task)별 모델

| 파일 | 작업 | 모델 | 결과 |
|---|---|---|---|
| `v05b_02_cls.py` | 분류 (Classification) | `yolo11n-cls.pt` | 이미지 전체가 무엇인지 + 확률 |
| `v05b_03_det.py` | 탐지 (Detection) | `yolo11n.pt` | 물체마다 네모 박스 + 이름 |
| `v05_05_seg.py` | 분할 (Segmentation) | `yolo11n-seg.pt` | 물체 모양대로 색칠 (마스크) |
| `v05b_04_pose.py` | 자세 (Pose) | `yolo11n-pose.pt` | 사람 관절 점(키포인트) + 뼈대 |

### 모델 크기
```
n (nano) → s (small) → m (medium) → l (large) → x (extra large)
```
- 뒤로 갈수록 **정확도↑ 속도↓ 용량↑**
- 실시간 영상에는 `n`, `s` 추천 (`v05_11`처럼 `x`를 쓰면 CPU에서 많이 느림)
- `model.names`를 출력하면 모델이 아는 클래스 목록 확인 가능 (COCO 80종: `0: person`, `2: car` …)

## 3. 추론 옵션 (파라미터)

| 옵션 | 뜻 | 예제 |
|---|---|---|
| `save=True` | 결과 이미지를 `runs/` 폴더에 자동 저장 | 07 |
| `conf=0.1` | 신뢰도가 이 값 이상인 것만 표시 (낮추면 더 많이 찾지만 오탐↑) | 08, 11 |
| `max_det=3` | 최대 탐지 개수 | 08 |
| `save_txt=True` | 결과를 텍스트 파일로 저장 (라벨 형식) | 08 |
| `visualize=True` | 모델 내부의 특징 맵을 그림으로 저장 (공부용) | 08 |
| `classes=[0, 2]` | 원하는 클래스만 탐지 (사람, 자동차) | 09 |
| `iou=0.01` | 겹친 박스를 얼마나 합칠지 기준 (낮을수록 겹친 박스를 더 많이 지움) | 09 |
| `verbose=False` | 터미널에 추론 로그를 출력하지 않음 | 11 |

- `v05b_08_param.py`는 직접 학습한 **표정 분류 모델**(`best.pt`)을 불러와 사용 (`make_cls_yolo_model` 참고)

## 4. 영상 / 실시간 CCTV

### v05_10_stream.py : CCTV 영상 보기
```python
cap = cv2.VideoCapture(stream_url)       # 영상 열기 (파일 경로, 웹캠 0, 스트림 주소 모두 가능)

while cap.isOpened():
    success, frame = cap.read()          # 한 프레임(사진 한 장)씩 읽기
    if not success:
        break
    cv2.imshow("CCTV", frame)
    if cv2.waitKey(1) & 0xFF == ord('q'):  # q 누르면 종료
        break

cap.release()
cv2.destroyAllWindows()
```
- `.m3u8` = 실시간 스트리밍(HLS) 주소 형식
- 영상 = **사진(프레임)의 연속** → 프레임마다 YOLO를 돌리면 실시간 탐지

### v05_11_stream_yolo.py : 실시간 탐지
- 반복문 안에서 `results = model(frame)` → `results[0].plot()` → `imshow`

### v05_12_puttext.py : 탐지 개수로 상태 표시
```python
count = len(results[0].boxes)    # 탐지된 물체 개수
cv2.putText(이미지, 글자, (x, y), 폰트, 크기, 색, 두께)
```
| 개수 | 상태 |
|---|---|
| 10개 이상 | Danger |
| 5개 이상 | Warning |
| 그 외 | Safe |

## 5. 팁
- **OpenCV 색은 RGB가 아니라 BGR 순서!**
  - `(255, 0, 0)` = 파랑, `(0, 0, 255)` = 빨강, `(0, 255, 255)` = 노랑
- `cv2.putText`는 **한글을 못 그림** (`???`로 나옴) → 한글은 PIL의 `ImageDraw` + 한글 폰트 사용
- `cv2.waitKey(1)`이 없으면 창이 그려지지 않음
- 이미지 경로는 **실행 위치 기준** → `woori` 폴더에서 실행해야 `05__yolo/01_basic/...` 경로가 맞음
- 모델 파일(`*.pt`)과 이미지·영상은 `.gitignore`로 GitHub에 올라가지 않음
- CCTV 스트림 주소는 바뀌거나 막힐 수 있음 → 안 열리면 주소부터 확인
