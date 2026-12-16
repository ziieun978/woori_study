# 06. Open API (국가교통정보센터 CCTV)

## 1. Open API란?
- 기관이나 회사가 가진 데이터를 **누구나 프로그램으로 가져다 쓸 수 있게** 공개한 창구
- 주소(URL)에 조건을 붙여 요청하면 → 데이터를 **JSON / XML** 형식으로 돌려줌
- 대부분 회원가입 후 발급받은 **인증키(API Key)**가 필요

## 2. 국가교통정보센터 ITS Open API
- 사이트: https://www.its.go.kr/opendata/
- 실시간 도로 소통 정보, 돌발 상황, **CCTV 영상 주소** 등을 제공
- 사용 순서: 회원가입 → 오픈API 활용 신청 → 인증키 발급 → 요청 주소에 키를 넣어 호출

### CCTV 정보 요청 주소
```
https://openapi.its.go.kr:9443/cctvInfo?apiKey=인증키&type=its&cctvType=1&minX=...&maxX=...&minY=...&maxY=...&getType=json
```

| 파라미터 | 뜻 | 예제 값 |
|---|---|---|
| `apiKey` | 발급받은 인증키 | |
| `type` | 도로 유형 (`its` 일반도로 / `ex` 고속도로) | `its` |
| `cctvType` | CCTV 종류 (1 = 실시간 스트리밍) | `1` |
| `minX`, `maxX` | 찾을 영역의 **경도** 범위 | `120.95 ~ 127.02` |
| `minY`, `maxY` | 찾을 영역의 **위도** 범위 | `30.55 ~ 37.65` |
| `getType` | 응답 형식 | `json` |

## 3. 예제 파일

### v06_02_openapi.py : CCTV 주소 가져오기
```
요청(urlopen) → bytes → str(decode) → dict(json.loads) → 표(DataFrame) → cctvurl 선택
```
```python
response = urllib.request.urlopen(url_cctv)
json_str = response.read().decode("utf-8")          # bytes → 글자
json_dict = json.loads(json_str)                     # 글자 → dict
cctv_play = pd.json_normalize(json_dict["response"]["data"])  # dict → 표
test_url = cctv_play["cctvurl"][77]                   # 77번째 CCTV 주소
```

### v06_03_openapi_def.py : 함수로 만들기
```python
def its_cctv(cctv_index: int = 77):
    ...
    return cctv_play["cctvurl"][cctv_index]
```
- 매개변수 `cctv_index`로 원하는 CCTV 번호를 받고, 영상 주소를 **반환**
- `: int = 77` → 타입 힌트(정수) + 기본값

### v06_04_openapi_yolo.py : CCTV + YOLO
```python
from v06_03_openapi_def import its_cctv
cap = cv2.VideoCapture(its_cctv(100))
```
- 다른 파일의 함수를 `import`해서 재사용
- 이후 흐름은 05장 실시간 탐지와 동일 (`read` → `model(frame)` → `plot` → `imshow`)
- `cv2.WINDOW_NORMAL` → 창 크기를 마우스로 조절 가능

## 4. 팁
- **인증키는 코드에 직접 쓰지 말고 `.env`에 저장** (07장 Groq 방식)
  ```python
  from dotenv import load_dotenv
  import os
  load_dotenv()
  key = os.getenv("ITS_API_KEY")
  ```
  - 키가 GitHub에 올라가면 누구나 내 키로 요청할 수 있음
- JSON 구조가 헷갈리면 `print(json_dict.keys())`로 한 단계씩 확인
- 표(DataFrame)를 보면 `cctvname`(CCTV 이름) 같은 다른 열도 있음 → 이름으로 원하는 CCTV 찾기 가능
- 위도·경도 범위를 좁히면 원하는 지역의 CCTV만 가져올 수 있음 (지도 앱에서 좌표 확인)
- import할 때 생기는 `__pycache__/` 폴더는 파이썬이 자동으로 만드는 캐시 (지워도 됨, git 제외)
