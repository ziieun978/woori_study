# Streamlit으로 CCTV 영상에 YOLO 탐지 결과와 그래프 띄우기

## 개요
`streamlit run 파일명.py` 한 줄로 브라우저에서 실시간 CCTV 탐지 화면을 만들었다. HTML이나 CSS 없이 파이썬 코드만 썼다. 첫 번째 예제는 영상만 보여 주고, 두 번째 예제는 탐지된 물체 개수를 막대그래프로 함께 보여 준다.

## 사용한 툴
- **Streamlit**: 파이썬 코드로 웹 화면을 만드는 라이브러리. `st.empty()`로 빈 자리를 만들고 그 자리를 계속 갈아 끼웠다.
- **Ultralytics (YOLO)**: 사진이나 영상에서 물체를 찾는 모델. `yolo11n.pt`를 불러와 프레임마다 탐지했다.
- **OpenCV (`cv2`)**: CCTV 스트림 주소를 열고 프레임을 한 장씩 읽었다.
- **pandas**: 탐지된 클래스 이름을 `value_counts()`로 세어 그래프 데이터로 만들었다.

## 핵심 코드
```python
@st.cache_resource      # 모델을 한 번만 불러오게 함
def load_model():
    return YOLO("yolo11n.pt")

results = model(frame)[0]
labels = [model.names[int(c)] for c in results.boxes.cls]

frame_box.image(results.plot(), channels="BGR")
chart_box.bar_chart(pd.Series(labels, dtype=str).value_counts())
```

## 배운 점
- Streamlit은 값이 바뀔 때마다 코드를 처음부터 다시 실행한다. 그래서 무거운 모델 로드는 `@st.cache_resource`로 한 번만 하게 했다.
- OpenCV 이미지는 색 순서가 BGR이라 `channels="BGR"`을 지정해야 색이 제대로 나온다.
- `st.empty()` 자리에 `.image()`를 반복해서 넣으면 같은 자리에서 영상처럼 갱신된다.
- `model.names`로 숫자 클래스를 이름(person, car 등)으로 바꿀 수 있다.
- 프레임 읽기에 실패하면 `st.warning()`으로 화면에 경고를 띄우고 반복문을 멈춘다.

## 같이 알아보면 좋은 팁
- **Streamlit `st.echarts_chart`**: Apache ECharts 옵션으로 차트를 그리고 Streamlit 테마를 적용한다. 지금 쓰는 `bar_chart`보다 자유롭게 꾸밀 수 있다. (1.64.0, 2026-09-15) — [Streamlit 2026 릴리스 노트](https://docs.streamlit.io/develop/quick-reference/release-notes/2026), 확인일 2026-12-17
- **Streamlit `st.cache_data`의 `max_size`**: 캐시가 쓰는 메모리를 함수별로 제한할 수 있다. 오래 켜 둔 앱에서 메모리가 늘어나는 걸 막는 데 쓴다. (1.67.0, 2026-11-05) — [Streamlit 2026 릴리스 노트](https://docs.streamlit.io/develop/quick-reference/release-notes/2026), 확인일 2026-12-17
- **YOLO26**: Ultralytics가 2026년 1월에 공개한 최신 모델. NMS 없이 끝까지 처리하는 구조이고, nano부터 extra large까지 5가지 크기가 있다. 지금 쓰는 YOLO11 대신 써 볼 수 있다. — [Ultralytics 블로그](https://www.ultralytics.com/blog/meet-ultralytics-yolo26-a-better-faster-smaller-yolo-model), 확인일 2026-12-17
