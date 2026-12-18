# 11. Streamlit (파이썬으로 웹 화면 만들기)

## 1. Streamlit이란?
- HTML·CSS 없이 **파이썬 코드만으로 웹 앱**을 만드는 라이브러리
- 데이터 시각화, AI 데모 화면을 빠르게 만들 때 많이 씀
- 사이트: https://streamlit.io

```bash
pip install streamlit
```

## 2. 실행 방법
```bash
streamlit run 11_streamlit/v11_02_streamlit_basic.py
```
- `python 파일.py`가 아니라 **`streamlit run`**으로 실행
- 브라우저가 자동으로 열림 (`http://localhost:8501`)
- 종료: 터미널에서 `Ctrl + C`
- 코드를 저장하면 브라우저 오른쪽 위의 **Rerun**으로 바로 반영

## 3. 예제 파일

### v11_02_streamlit_basic.py : 웹에서 YOLO 실시간 CCTV 탐지
```python
st.set_page_config(layout="wide")      # 화면을 넓게
st.title("YOLO 실시간 CCTV 탐지")        # 제목
frame_placeholder = st.empty()         # 영상을 계속 갈아 끼울 빈 자리

while cap.isOpened():
    success, frame = cap.read()
    results = model(frame)
    frame_placeholder.image(results[0].plot(), channels="BGR")
```
- 05장의 `cv2.imshow`(윈도우 창) 대신 **웹 페이지**에 영상을 보여줌
- `st.empty()` 자리에 `.image()`를 반복해서 넣으면 → 같은 자리에서 영상처럼 갱신
- OpenCV 이미지는 BGR이라 `channels="BGR"`을 꼭 지정 (안 하면 색이 파랗게 나옴)
- 실패하면 `st.warning()`으로 화면에 노란 경고 표시

## 4. 자주 쓰는 기능

| 코드 | 화면 |
|---|---|
| `st.title("제목")` / `st.header()` / `st.write()` | 제목, 소제목, 아무 내용 |
| `st.image(이미지)` | 이미지 |
| `st.button("눌러")` | 버튼 (눌리면 `True`) |
| `st.text_input("질문")` | 글자 입력칸 |
| `st.slider("conf", 0.0, 1.0, 0.5)` | 슬라이더 |
| `st.file_uploader("이미지 선택")` | 파일 업로드 |
| `st.sidebar.무엇()` | 왼쪽 사이드바에 배치 |
| `st.success()` / `st.warning()` / `st.error()` | 초록 / 노랑 / 빨강 알림 |

## 5. 팁
- Streamlit은 버튼을 누르거나 값을 바꿀 때마다 **코드를 처음부터 다시 실행**함
  - 모델 로드처럼 무거운 작업은 `@st.cache_resource`를 붙인 함수로 만들면 한 번만 실행됨
    ```python
    @st.cache_resource
    def load_model():
        return YOLO("yolo11n.pt")
    ```
- 슬라이더로 `conf` 값을 바꾸게 하면 탐지 결과를 웹에서 바로 비교할 수 있음
- 지금까지 만든 것들(OCR, 요약, Groq 챗봇)도 Streamlit 화면으로 바꿔볼 수 있음
  - 챗봇은 `st.chat_input()`, `st.chat_message()`로 채팅 화면 구성
