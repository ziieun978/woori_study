# 09. Transformers (내 컴퓨터에서 모델 실행)

## 1. Transformers란?
- Hugging Face의 모델을 **내 컴퓨터로 내려받아 직접 실행**하는 라이브러리
- 08장의 `InferenceClient`(외부 서버, 크레딧 차감)와 달리 **무료**, 대신 처음 실행할 때 모델 다운로드 시간이 걸림
- 다운로드한 모델은 `C:\Users\<사용자>\.cache\huggingface\hub`에 저장되어 두 번째부터는 바로 실행됨

```bash
pip install transformers sentence-transformers deep-translator
```

### pipeline: 가장 쉬운 사용법
```python
from transformers import pipeline

도구 = pipeline("작업 이름", model="모델 이름")
결과 = 도구(입력)
```

| 작업 이름 | 하는 일 | 예제 |
|---|---|---|
| `sentiment-analysis` | 감정 분석 (긍정/부정) | 02 |
| `text-generation` | 이어서 문장 생성 | 03 |
| `summarization` | 요약 | 04, 05 |

## 2. 폴더 구성
- `eng/` : 영어 문장 + 영어 모델
- `kor/` : 같은 예제를 **한국어**로 바꾼 버전

| 번호 | 내용 | eng 모델 | kor 모델 |
|---|---|---|---|
| 01 | 문장 유사도 | `all-MiniLM-L6-v2` | `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` |
| 02 | 감정 분석 | 기본 모델 (영어 전용) | `tabularisai/multilingual-sentiment-analysis` |
| 03 | 문장 생성 | `gpt2` | `skt/kogpt2-base-v2` |
| 04 | 요약 | `t5-small` | `eenzeenee/t5-base-korean-summarization` |
| 05 | 요약 + 번역 | `t5-small` → 한국어 번역 | 한국어 요약 → 영어 번역 |

## 3. 예제 정리

### 01 문장 유사도 (sentence-transformers)
```python
emb1 = model.encode(sen1, convert_to_tensor=True)
emb2 = model.encode(sen2, convert_to_tensor=True)
cos_sim = util.pytorch_cos_sim(emb1, emb2)
```
- 문장 → 숫자 벡터(임베딩) → **코사인 유사도** (-1 반대 / 0 무관 / 1 같은 의미)
- 한국어는 이름에 `multilingual`이 들어간 모델 사용
- kor 결과: "오늘 회의는 비대면으로 진행됩니다." vs "오늘 회의는 온라인으로 열릴 예정이에요." → **0.4933**
  - 뜻이 비슷한데 점수가 낮은 건 작은 모델(MiniLM)의 한계. `mpnet`이 들어간 더 큰 다국어 모델로 바꾸면 달라짐

### 02 감정 분석
```python
results = classifier(text)
print(results[0]['label'], results[0]['score'])
```
- 결과는 **리스트 안의 딕셔너리** → `[0]['label']`로 꺼냄
- 영어 기본 모델은 `POSITIVE` / `NEGATIVE` 두 가지, 다국어 모델은 `Very Negative` ~ `Very Positive` 처럼 더 세분화됨
- 팁: 라벨을 딕셔너리로 한국어("부정", "긍정")로 바꿔 출력하면 보기 좋음

### 03 문장 생성
| 옵션 | 뜻 |
|---|---|
| `max_new_tokens` | 새로 만들 토큰(단어 조각) 최대 개수 |
| `num_return_sequences` | 만들 문장 개수 |
| `truncation` | 입력이 너무 길면 자르기 |
- 팁: 같은 말이 반복되면 `repetition_penalty=1.2` 같은 옵션 추가

### 04 요약
| 옵션 | 뜻 |
|---|---|
| `min_length` / `max_length` | 요약 결과의 최소/최대 길이 (토큰 기준) |
| `do_sample=False` | 매번 같은 결과가 나오게 (랜덤 X) |
- 한국어 T5 모델은 원문 앞에 **`"summarize: "` 접두어**를 붙여야 함 (모델 카드에 나온 사용법)
  ```python
  summary = summarizer("summarize: " + text, ...)
  ```
- 원문이 짧은데 `min_length`가 크면 요약이 원문만큼 길어짐 → 숫자를 줄이기
- 이 모델은 새 문장을 지어내기보다 **중요한 앞부분을 뽑아 오는** 방식이라 결과가 원문과 비슷하게 보일 수 있음

### 05 요약 + 번역 (deep-translator)
```python
from deep_translator import MyMemoryTranslator

MyMemoryTranslator(source="ko-KR", target="en-US").translate(문장)
```
- **영어 모델**로 한국어를 처리하려면: 한국어 → (ko→en 번역) → 영어 모델 → (en→ko 번역) → 한국어
- **한국어 모델**을 쓰면 번역 없이 바로 처리 가능 (kor/05는 한국어 요약 후 영어로 번역)
- MyMemory 무료 번역은 한 번에 **약 500자**까지만 가능

## 4. 자주 만난 오류

| 오류 메시지 | 원인 | 해결 |
|---|---|---|
| `cannot import name 'pipline'` | 오타 | `pipeline` |
| `ts-small is not a local folder and is not a valid model identifier` (404) | 모델 이름 오타 (s ↔ 5) | `t5-small` |
| `Unknown task summerization, available tasks are [...]` | 작업 이름 오타 | `summarization` (목록에서 철자 비교) |
| `NameError: name 'trans_en_to_ko' is not defined` | 함수 이름을 바꾸고 호출하는 곳은 안 바꿈 | 정의와 호출 이름 맞추기 |
| `Ignoring args : (...)` 경고 + 엉뚱한 요약 | `"summarize: ", text` 처럼 **쉼표**로 나눠서 원문이 버려짐 | `"summarize: " + text` (**+**로 이어 붙이기) |

## 5. 팁
- **모델 찾기**: https://huggingface.co/models → 왼쪽 **Tasks**(예: Summarization)와 **Languages**(Korean) 필터 → 다운로드 수가 많은 모델부터
- **모델 카드 꼭 읽기**: 접두어, 입력 형식, 라벨 종류 등 모델마다 사용법이 다름
- **영어 모델 vs 한국어 모델**
  - 번역 방식: 좋은 영어 모델을 그대로 쓸 수 있지만 번역 과정에서 뜻이 바뀔 수 있고 인터넷이 필요
  - 한국어 모델: 번역이 필요 없지만 모델 선택지가 적고 크기가 클 수 있음
- 처음 실행할 때 `symlinks` 관련 경고가 나와도 동작에는 문제 없음 (윈도우 캐시 저장 방식 안내)
- 큰 모델은 메모리를 많이 쓰므로 `small`, `base`처럼 작은 모델부터 시험
