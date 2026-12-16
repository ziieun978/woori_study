# 10. OCR (이미지 속 글자 읽기)

## 1. OCR이란?
- **O**ptical **C**haracter **R**ecognition: 이미지에 있는 글자를 텍스트로 바꾸는 기술
- 이번 장에서는 구글이 만든 오픈소스 OCR 엔진 **Tesseract**를 파이썬(`pytesseract`)으로 사용

## 2. 준비
1. Tesseract 프로그램 설치 (윈도우): https://github.com/UB-Mannheim/tesseract/wiki
   - 설치할 때 **Additional language data**에서 **Korean** 체크
   - 설치 후 `C:\Program Files\Tesseract-OCR\tessdata`에 `kor.traineddata`가 있으면 성공
2. 파이썬 라이브러리 설치
   ```bash
   pip install pytesseract pillow
   ```
   - 이 PC에서는 `py311` 가상환경에 설치되어 있음 (`llm` 환경에는 없음)

```python
pytesseract.pytesseract.tesseract_cmd = "C:/Program Files/Tesseract-OCR/tesseract.exe"
```
- `pytesseract`는 Tesseract 프로그램을 대신 실행해 주는 연결 도구라서 **프로그램 경로**를 알려줘야 함

## 3. 예제 파일

### v10_02_ocr_img.py : 영어 이미지 (`ocr.png`)
```python
results = pytesseract.image_to_string(image, lang="eng")
```

### v10_03_ocr_kor.py : 한글 / 한글+영어 영수증
```python
pytesseract.image_to_string(image, lang="kor")            # 한글
pytesseract.image_to_string(image_kor_eng, lang="eng+kor")  # 한글 + 영어
```
- 여러 언어가 섞여 있으면 `+`로 이어서 지정

| 이미지 | 내용 |
|---|---|
| `ocr_kor.jpg` | 실제 마트 영수증 사진 (한글 위주) · 출처: 위키미디어 공용 (자유 라이선스) |
| `ocr_kor_eng.jpg` | 한글+영어 카페 영수증 · **연습용으로 만든 샘플** (가게·주소 가짜) |

## 4. 결과 비교

| 이미지 | 결과 | 이유 |
|---|---|---|
| 샘플 영수증 (깨끗한 이미지) | 거의 정확 (`합계 TOTAL 22,000`) | 흰 배경 + 검은 글씨 + 반듯함 |
| 실제 영수증 사진 | 안내문은 정확, 상품명·합계는 틀림 (`- 합 계 11,400` → `- 호 기 11 ,ㄴ4ㅋ00`) | 구겨진 종이, 누런 조명, 기울어짐 |
| 표지판 사진 (처음 테스트) | 거의 실패 | 반사 무늬, 색 배경, 복잡한 배경 |

> Tesseract는 **스캔한 문서처럼 흰 종이에 검은 글씨**일 때 가장 잘 읽음

## 5. 전처리 (OCR 전에 이미지 다듬기)
```python
gray = image.convert("L")              # 1. 흑백 변환
w, h = gray.size
big = gray.resize((w * 2, h * 2))      # 2. 크기 2배
results = pytesseract.image_to_string(big, lang="kor")
```
- `"L"` = Luminance(밝기) → 흑백 모드
- 작은 글씨는 키우면 인식률이 올라감
- `gray.save("파일명.jpg")`로 저장해서 눈으로 확인하면 좋음
- 한 단계씩 바꾸고 실행해서 **원본 / 흑백 / 흑백+확대** 결과를 비교하기

### 더 해볼 수 있는 전처리
| 방법 | 코드 예시 | 효과 |
|---|---|---|
| 자르기 | `image.crop((왼쪽, 위, 오른쪽, 아래))` | 글자 영역만 남겨 배경 잡음 제거 |
| 이진화 | `gray.point(lambda p: 255 if p > 150 else 0)` | 완전한 흑/백으로 만들어 글자를 또렷하게 (150은 조절) |
| 대비 높이기 | `ImageEnhance.Contrast(gray).enhance(2)` | 누런 영수증처럼 흐린 이미지에 효과 |
| 회전 | `image.rotate(각도, expand=True)` | 기울어진 사진 바로잡기 |

## 6. 팁
- **psm 옵션**: Tesseract에게 이미지의 글자 배치를 알려줌
  ```python
  pytesseract.image_to_string(image, lang="kor", config="--psm 6")
  ```
  | psm | 뜻 |
  |---|---|
  | 3 | 자동 (기본값) |
  | 6 | 하나의 문단 블록 (영수증에 잘 맞는 편) |
  | 7 | 한 줄짜리 글자 |
- 한글은 `카 페 라떼`처럼 **글자 사이에 공백이 끼어드는** 경우가 많음 → 결과에서 공백을 지우고 비교하기도 함
- 숫자(금액)만 필요하면 정규표현식(`re`)으로 결과에서 숫자만 뽑아내기
- 사진 속 글자가 많이 안 읽히면 딥러닝 기반 OCR(**EasyOCR**, **PaddleOCR**)도 시도해 볼 만함 (한국어 지원, 대신 설치가 무거움)
- 영수증·신분증 등 실제 문서 사진은 **개인정보**가 들어 있을 수 있으니 공유·업로드에 주의
