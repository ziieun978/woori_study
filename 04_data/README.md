# 📊 Data 로드맵 — AI 학습을 위한 데이터 수집 · 증강 · 라벨링

> 출처: [학습 허브 — Data](https://261207-260126-bucheon.vercel.app/data.html)

AI 모델을 학습시키려면 많은 예시 데이터(사진·영상)가 필요합니다. 이 문서는 **공개 데이터 수집 → 직접 촬영 → 자동 수집 → 데이터 증강 → 라벨링**까지 데이터 준비 전 과정을 정리합니다.

## 목차

1. [데이터 수집 (공개 데이터)](#1-데이터-수집-공개-데이터)
2. [데이터 수집 탐구 (과제)](#2-데이터-수집-탐구-과제)
3. [로컬 데이터 수집 (카메라 촬영)](#3-로컬-데이터-수집-카메라-촬영)
4. [함수로 만들기 (def)](#4-함수로-만들기-def)
5. [스케줄 자동 수집 (schedule)](#5-스케줄-자동-수집-schedule)
6. [데이터 증강 (이미지 변환)](#6-데이터-증강-이미지-변환)
7. [데이터 라벨링 (위치 기록)](#7-데이터-라벨링-위치-기록)
8. [용어 정리](#용어-정리)

---

## 1. 데이터 수집 (공개 데이터)

무료 공개 사이트에서 CSV · JSON · 이미지를 다운로드해 **내 데이터셋**을 만듭니다.

```
공개 데이터 사이트 → 다운로드 (CSV · JSON · 이미지) → 내 데이터셋
```

### 주요 공개 데이터 소스 5가지

| 사이트 | 설명 |
|---|---|
| [AIhub](https://www.aihub.or.kr/) | 한국 정부가 만든 AI 데이터 모음. 한국어 음성·이미지·영상 무료 |
| [CrowdHuman](https://www.crowdhuman.org/) | 사람 탐지 AI 학습용 사진. 사람 위치가 이미 표시되어 있음 |
| [서울 열린데이터광장](https://data.seoul.go.kr/) | 서울시 실시간 데이터 (CCTV 정보, 교통, 인구 등) |
| [Pexels](https://www.pexels.com/) | 고화질 사진·영상 무료, 상업적 이용 허용 |
| [EarthCam](https://www.earthcam.com/) | 전 세계 실시간 CCTV 영상, 야외 환경 데이터 수집용 |

### 추가 데이터 링크

| 사이트 | 설명 |
|---|---|
| [공공데이터포털](https://www.data.go.kr/) | 정부 부처 공개 데이터 통합 포털, 10만+ 데이터셋 |
| [Kaggle Datasets](https://www.kaggle.com/datasets) | 수백만 공개 데이터셋 + ML 커뮤니티 · 경진대회 · 노트북 |
| [Hugging Face Datasets](https://huggingface.co/datasets) | NLP · 컴퓨터 비전 최신 AI 학습용 데이터 허브 |
| [UCI ML Repository](https://archive.ics.uci.edu/) | 클래식 ML 데이터셋 689종 (분류·회귀 벤치마크) |
| [Google Dataset Search](https://datasetsearch.research.google.com/) | 웹상 2,500만 개 데이터셋 메타 검색 엔진 |
| [Roboflow Universe](https://universe.roboflow.com/) | 컴퓨터 비전 데이터셋 20만+ 개, 이미지 1억+ 장 |
| [Open Images Dataset](https://storage.googleapis.com/openimages/web/index.html) | Google 제공 900만 장, 라벨·바운딩 박스 포함 |
| [COCO Dataset](https://cocodataset.org/) | 객체 감지·분할·캡셔닝용, 33만 장 · 80개 카테고리 |
| [ImageNet](https://image-net.org/) | 1,400만 장 · 2만 개 카테고리 시각 인식 기준 DB |

---

## 2. 데이터 수집 탐구 (과제)

**출발점: 서비스부터 정한다.** 만들고 싶은 서비스를 정하고 필요한 데이터를 탐구합니다.

다음 5가지 질문에 순서대로 답합니다.

1. **서비스** — 어떤 서비스를 만들고 싶은가?
2. **필요한 데이터** — 서비스를 만들려면 어떤 데이터가 필요한가?
3. **입력값 · 출력값** — 입력값 → 내 서비스 → 출력값
4. **타겟층** — 누가 이 서비스를 쓰는가?
5. **자유 작성** — 그 외 떠오르는 아이디어

📎 **제출:** `data_이름.md` 파일을 [구글 드라이브 제출 폴더](https://drive.google.com/drive/folders/1soarCXyEQ_M2sMs-skQhA4rMR7YkYqQW)에 업로드

---

## 3. 로컬 데이터 수집 (카메라 촬영)

웹캠으로 직접 찍어 **나만의 이미지 데이터셋**을 만듭니다.

### 사진 1장 저장 4단계

| 단계 | 내용 | 코드 |
|---|---|---|
| 1 | 폴더 준비 | `os.makedirs()` |
| 2 | 카메라 켜기 | `cv2.VideoCapture(0)` |
| 3 | 촬영 · 저장 | `cap.read()` → `cv2.imwrite()` |
| 4 | 카메라 끄기 | `cap.release()` |

결과: `captured_images/result_<시간>.jpg` (파일 이름이 찍은 시간이라 겹치지 않음)

### 설치

```bash
pip install opencv-python
```

### 전체 코드

```python
import cv2
import os
from datetime import datetime

# [1단계] 사진을 저장할 폴더 준비
save_dir = "./captured_images"
os.makedirs(save_dir, exist_ok=True)  # 폴더가 없으면 자동으로 만들어요

# [2단계] 카메라를 켭니다 (0 = 내 컴퓨터의 첫 번째 카메라)
cap = cv2.VideoCapture(0)

# [3단계] 사진 한 장을 찍습니다
success, frame = cap.read()  # success=True면 성공, frame=찍힌 이미지
if success:
    # 사진 파일명: 찍은 시간을 쓰면 여러 장을 찍어도 이름이 겹치지 않아요
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")  # 예: 20260510_143022
    file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")

    # 파일로 저장
    cv2.imwrite(file_path, frame)
    print(f"사진이 저장됐습니다: {file_path}")
else:
    print("카메라를 찾을 수 없어요")

# [4단계] 카메라를 끕니다 (사용 후 반드시 해제)
cap.release()
```

### 코드 설명

| 코드 | 의미 |
|---|---|
| `cv2.VideoCapture(0)` | 카메라 켜기 — 0 = 첫 번째 카메라 |
| `cap.read()` | 카메라에서 사진 한 장 가져오기 |
| `cv2.imwrite()` | 사진을 파일로 저장 |

### 자주 묻는 질문

- **사진은 어디에 저장되나요?** → 실행한 폴더 안의 `captured_images` (없으면 자동 생성)
- **카메라가 두 대라면?** → `VideoCapture(0)`, `VideoCapture(1)` 번호를 바꿔 테스트
- **여러 장을 한 번에 찍으려면?** → `cap.read()`를 `for` / `while` 반복문 안에 넣기
- **`cap.release()`를 빠뜨리면?** → 카메라가 켜진 채로 남아 다른 프로그램이 못 쓸 수 있음. 항상 마지막에 해제

> 참고: [OpenCV — 카메라 영상 다루기](https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html)

---

## 4. 함수로 만들기 (def)

3번 촬영 코드 4단계를 **하나의 함수로 묶어**, 이름만 부르면 몇 번이든 다시 찍을 수 있게 합니다.

```
① 정의 (1번)  def capture_images():  [폴더 준비 → 카메라 켜기 → 촬영·저장 → 카메라 끄기]
② 호출 (여러 번)  capture_images()  → 사진 1장씩 captured_images 폴더에 저장
```

| 구분 | 03 코드 그대로 | 04 함수 |
|---|---|---|
| 실행 | 위 → 아래 1번 | 이름을 부를 때마다 |
| 여러 장 | 코드를 복사해 반복 | `capture_images()` 다시 호출 |
| 다음 단계 | — | 5번 스케줄에 함수 이름을 넘김 |

### 전체 코드

```python
import cv2  # 컴퓨터 비전
import os   # OS 접근 관련
from datetime import datetime  # 날짜 관련

def capture_images():
    # 1. 저장 디렉토리 설정
    save_dir = "./captured_images"  # 사진을 저장할 폴더 경로
    os.makedirs(save_dir, exist_ok=True)  # 폴더가 없으면 생성

    # 2. 카메라 연결
    cap = cv2.VideoCapture(0)

    # 3. 프레임 읽기
    success, frame = cap.read()
    if success:
        print("프레임 읽기 성공")

        # 현재 시간 기반 파일명 생성
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")

        # 이미지 파일 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장 됐습니다. {file_path}")
    else:
        print("프레임 읽기 실패")

    # 4. 자원 해제
    cap.release()
    cv2.destroyAllWindows()

# 함수 호출
capture_images()
```

- `def 이름():` — 아래에 실행할 코드를 묶어 이름을 붙이는 것 (함수 정의)
- `이름()` — 묶어 둔 코드를 실행하는 것 (함수 호출)
- `cv2.destroyAllWindows()` — OpenCV가 연 창을 모두 닫음

> 참고: [Python 튜토리얼 — 함수 정의하기](https://docs.python.org/ko/3/tutorial/controlflow.html#defining-functions)

---

## 5. 스케줄 자동 수집 (schedule)

`schedule` 라이브러리로 4번 함수를 **정해진 간격마다 자동 실행** — 사람이 없어도 사진이 쌓입니다.

```
예약 설정 (1번): schedule.every(5).seconds.do(capture_images)
      ↓
while True:
    run_pending() → 5초 지났나? → 예: capture_images() 사진 저장
    time.sleep(1) → 다시 처음으로
```

촬영 시점: 시작 후 5초, 10초, 15초 … (시작 직후에는 찍지 않음)

### 설치

```bash
pip install schedule
```

### 전체 코드

```python
import cv2  # 컴퓨터 비전
import os   # OS 접근 관련
from datetime import datetime  # 날짜 관련
import schedule
import time

# 사진 캡쳐 간격 설정
interval_time = 5

def capture_images():
    # 1. 저장 디렉토리 설정
    save_dir = "./captured_images"  # 사진을 저장할 폴더 경로
    os.makedirs(save_dir, exist_ok=True)  # 폴더가 없으면 생성

    # 2. 카메라 연결
    cap = cv2.VideoCapture(0)

    # 3. 프레임 읽기
    success, frame = cap.read()
    if success:
        print("프레임 읽기 성공")

        # 현재 시간 기반 파일명 생성
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        file_path = os.path.join(save_dir, f"result_{timestamp}.jpg")

        # 이미지 파일 저장
        cv2.imwrite(file_path, frame)
        print(f"사진이 저장 됐습니다. {file_path}")
    else:
        print("프레임 읽기 실패")

    # 4. 자원 해제
    cap.release()
    cv2.destroyAllWindows()

# 스케쥴러 설정
schedule.every(interval_time).seconds.do(capture_images)
print(f"{interval_time}초 간격으로 데이터를 수집합니다.")

# 스케쥴러 실행
while True:
    schedule.run_pending()  # 예약된 작업 실행
    time.sleep(1)           # 1초 대기
```

### 코드 설명

| 코드 | 의미 |
|---|---|
| `schedule.every(interval_time).seconds.do(capture_images)` | 5초마다 `capture_images` 실행을 예약 (1번만 설정) |
| `schedule.run_pending()` | 시간이 된 예약 작업만 실행 |
| `time.sleep(1)` | 1초 쉬고 다시 확인 |

- `.do(함수)`에는 **괄호 없이** 함수 이름만 넘깁니다 → `capture_images` (O), `capture_images()` (X)
- ⏹ `while True`는 끝나지 않습니다. 멈추려면 터미널에서 **Ctrl + C**

> 참고: [schedule 공식 문서](https://schedule.readthedocs.io/)

---

## 6. 데이터 증강 (이미지 변환)

사진 1장을 **회전 · 밝기 · 반전**으로 변형해 학습 데이터를 늘리는 기법입니다.

```
원본 1장 (Image.open)
 ├─ 회전 90°   img.rotate(90)
 ├─ 밝기 50%   ImageEnhance.Brightness(img).enhance(0.5)
 └─ 좌우 반전  ImageOps.mirror(img)
 → 원본 포함 4장
```

### 설치

```bash
pip install pillow matplotlib
```

### 전체 코드

```python
from PIL import Image, ImageEnhance, ImageOps  # Pillow — 이미지 열기·변환·저장 라이브러리
import matplotlib.pyplot as plt                # matplotlib — 이미지를 화면에 그려 보여주는 시각화 라이브러리

# [1단계] 이미지 불러오기 — PNG·JPG 모두 가능
img = Image.open("이미지 파일 경로 입력")
img = img.convert("RGB")  # PNG 투명 채널(RGBA) 제거 — 안 하면 .jpg 저장에서 오류

# [2단계] 회전 — 90도 반시계 방향
img_rotated = img.rotate(90)

# [3단계] 밝기 조절 — 0.5 = 원본의 50%
enhancer = ImageEnhance.Brightness(img)
img_brightness = enhancer.enhance(0.5)

# [4단계] 좌우 반전 — 거울처럼 뒤집기
img_flip = ImageOps.mirror(img)

# [5단계] 시각화 — 원본·변환 결과를 한 화면에 비교
fig, ax = plt.subplots(2, 3, figsize=(20, 10))

ax[0,0].imshow(img);            ax[0,0].axis('off'); ax[0,0].set_title("Original")
ax[0,1].imshow(img_rotated);    ax[0,1].axis('off'); ax[0,1].set_title("Rotated 90")
ax[0,2].imshow(img_brightness); ax[0,2].axis('off'); ax[0,2].set_title("Brightness")
ax[1,0].imshow(img_flip);       ax[1,0].axis('off'); ax[1,0].set_title("Flip")

plt.show()

# [6단계] 저장 — 변환된 이미지 3장 출력
img_rotated.save("./img_rotated.jpg")
img_brightness.save("./img_brightness.jpg")
img_flip.save("./img_flip.jpg")

print("이미지 저장이 잘 됐습니다.")
```

### 코드 설명

| 코드 | 의미 |
|---|---|
| `img.rotate(90)` | 90도 회전 |
| `ImageEnhance.Brightness(img).enhance(0.5)` | 밝기 50%로 |
| `ImageOps.mirror(img)` | 좌우 반전 (거울 이미지) |

### 자주 묻는 질문

- **왜 필요한가요?** → 학습 이미지가 적으면 특정 각도·밝기에만 익숙해져 틀리기 쉬움. 변형 이미지로 폭넓게 학습
- **다른 변환은?** → `ImageFilter.BLUR`(흐리게), `ImageOps.grayscale`(흑백), `ImageEnhance.Contrast`(대비) 등 PIL만으로 10가지 이상
- **PIL vs OpenCV?** → 파일 변환·저장은 **PIL**, 실시간 처리·카메라 연동은 **OpenCV(cv2)**
- **PNG가 아니어도 되나요?** → `Image.open()`은 JPG·BMP·TIFF 등 대부분 지원. `convert("RGB")`는 PNG 투명 채널 제거용이라 JPG는 생략 가능
- **YOLO 학습에 쓰려면?** → 이미지는 `images/train`, 같은 이름의 라벨 `.txt`는 `labels/train`에 둠

> 참고: [Pillow 공식 문서](https://pillow.readthedocs.io/)

---

## 7. 데이터 라벨링 (위치 기록)

AI 학습용 이미지에 객체 위치를 **박스로 표시하고 좌표를 기록**하는 작업입니다. 결과는 CSV · JSON 등으로 내보낼 수 있습니다.

### YOLO 좌표 형식 (.txt)

이미지에 박스를 그리면, **같은 이름의 `.txt` 파일 한 줄**에 5개 값이 0~1 비율로 저장됩니다. (한 줄 = 객체 하나, 클래스 번호는 0부터)

```text
# 형식: class x_center y_center width height
# 모든 값은 0~1 정규화 비율 (이미지 크기 기준)
#   x_center = 픽셀 중심 x ÷ 이미지 너비
#   y_center = 픽셀 중심 y ÷ 이미지 높이
#   width    = 픽셀 너비   ÷ 이미지 너비
#   height   = 픽셀 높이   ÷ 이미지 높이

0 0.525 0.376 0.284 0.418
# 클래스번호  x     y     w     h
```

### 라벨링 도구

| 도구 | 유형 | 특징 |
|---|---|---|
| [LabelImg](https://github.com/HumanSignal/labelImg/tree/master) | 로컬 설치형 | 무료 오픈소스. 2024년 보관(개발 종료) → Label Studio로 이전 |
| [Roboflow](https://roboflow.com/) | 웹 기반 | 브라우저 라벨링 · 팀 협업 · 자동 데이터 증강 |
| [Label Studio](https://labelstud.io/) | 로컬·웹 겸용 | 무료 오픈소스 · 데이터 외부 유출 없음 · 박스·폴리곤 · YOLO 형식 내보내기 · AI 초안 연동 |

### AI 초안 라벨링 (자동 라벨링)

| 이전 — 사람이 전부 직접 | 지금 — AI 초안 → 사람 검수 |
|---|---|
| 원본 이미지 → 사람이 박스를 직접 그림(LabelImg) → 학습 | 원본 이미지 → AI가 박스 초안(YOLO-World · SAM 3) → 사람이 검수·수정(Roboflow) → 학습 → 헷갈린 사진만 골라 다시 검수(능동 학습) |
| 사진마다 수작업이라 오래 걸림 | 반복 — 헷갈린 사진만 다시 |

```bash
pip install ultralytics
```

```python
from ultralytics import YOLOWorld

model = YOLOWorld("yolov8s-worldv2.pt")  # 글자로 클래스를 지정하는 탐지 모델
model.predict("라벨링할 이미지 상대 경로", save_txt=True)
```

| 코드 / 경로 | 의미 |
|---|---|
| `save_txt=True` | 박스를 YOLO 형식 txt로 저장 |
| `runs/detect/predict/labels/` | 사진마다 같은 이름의 txt가 생기는 곳 |

### Label Studio 사용법

```bash
pip install label-studio
label-studio start        # 브라우저에서 http://localhost:8080 열림
```

⚠ `TypeError: Unknown option 'send_default_pii'` 오류가 나면 아래 명령 후 다시 `label-studio start`

```bash
pip install "sentry-sdk<3"
```

**라벨링 순서**

1. 실행·접속 — `label-studio start` → `localhost:8080`
2. 회원가입 — Sign Up (내 PC 안의 로컬 계정)
3. 프로젝트 만들기 — Create Project → Project Name
4. 사진 올리기 — Data Import → 사진 끌어다 놓기
5. 라벨 종류 정하기 — Labeling Setup → Bounding Boxes → Save
6. 박스 그리기 (사진마다 반복) — Label All Tasks → 라벨 선택 → 드래그 → Submit
7. 내보내기 — Export → YOLO with Images → 결과 zip = `images/` · `labels/` · `classes.txt`

### AI 초안 고치기 (Roboflow)

1. 초안 만들기 — `predict(save_txt=True)` → `labels/*.txt`
2. 업로드 — Roboflow → Upload → 사진 + txt + `classes.txt`
3. 검수·수정 — Annotate → 틀린 박스만 고치기
4. 내보내기 — Export Dataset → YOLO

### classes.txt 만들기

YOLO 라벨 txt에는 이름 없이 **번호만** 있습니다. `classes.txt`는 **번호 ↔ 이름 대응표**입니다(줄 순서 = 번호).

- `input.txt`: `0 0.49 0.60 0.23 0.39` → 0번이 무엇인지 모름
- `classes.txt`: `person`(0) · `bicycle`(1) · `car`(2) …
- `classes.txt`가 없으면 Roboflow 화면에서 박스 이름이 번호로만 보이고, 있으면 `person` · `car`처럼 이름으로 보임

```python
from ultralytics import YOLOWorld

model = YOLOWorld("yolov8s-worldv2.pt")

names = model.names
# model.names = {0: "person", 1: "bicycle", 2: "car", ...}  ← 번호: 이름 딕셔너리

# classes.txt 파일을 쓰기("w") 모드로 연다
with open("classes.txt", "w") as f:
    # 0번부터 순서대로 이름을 한 줄씩 적는다
    for number in names:
        name = names[number]   # 번호로 이름 꺼내기 (0 → "person")
        f.write(name + "\n")   # 이름 쓰고 줄바꿈

print("classes.txt 저장 완료")
```

💡 학습(`model.train`)에는 `classes.txt` 대신 `data.yaml`의 `names`를 사용합니다. Roboflow에서 Export → YOLO 하면 자동으로 생성됩니다.

> 참고: [Ultralytics — YOLO 데이터셋 형식](https://docs.ultralytics.com/ko/datasets/detect/#ultralytics-yolo-format) · [Label Studio — classes.txt 예시](https://github.com/HumanSignal/label-studio-converter#yolo-directory-structure) · [Roboflow — YOLO 라벨맵 형식](https://roboflow.com/formats/yolo-darknet-txt)

---

## 용어 정리

| 용어 | 뜻 |
|---|---|
| 타임스탬프 | 찍은 시간(예: `20260510_143022`). 파일 이름에 쓰면 여러 장이어도 겹치지 않음 |
| 함수 정의 / 호출 | `def 이름():`로 코드를 묶고, `이름()`으로 실행 |
| 스케줄러 | 정해 둔 시간·간격에 작업을 대신 실행해 주는 도구 |
| 데이터 증강 | 원본을 변형해 학습 데이터 수를 늘리는 것 |
| Pillow (PIL) | 이미지 열기·변환·저장 라이브러리 |
| 바운딩 박스 | 객체를 둘러싼 사각형 |
| 정규화 | 픽셀 값을 이미지 크기로 나눠 0~1 비율로 바꾸는 것 |
| 자동 라벨링 | AI가 박스를 먼저 그리고 사람은 검수만 하는 방식 |
| 능동 학습 | 모델이 헷갈린 데이터만 골라 사람이 라벨링하는 방식 |
| 합성 데이터 | 실제 촬영 대신 생성 AI·시뮬레이션으로 만든 학습 데이터 |

## 전체 설치 명령 모음

```bash
pip install opencv-python         # 카메라 촬영
pip install schedule              # 자동 수집
pip install pillow matplotlib     # 데이터 증강
pip install ultralytics           # YOLO-World 자동 라벨링
pip install label-studio          # 라벨링 도구
```
