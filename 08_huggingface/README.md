# 08. Hugging Face

## 1. Hugging Face란?
- AI 모델, 데이터셋, 데모(Spaces)를 공유하는 **AI 플랫폼** (AI계의 GitHub)
- 사이트: https://huggingface.co

| 메뉴 | 내용 |
|---|---|
| **Models** | 공개된 AI 모델 (LLM, 이미지 생성, 번역 등) |
| **Datasets** | 학습용 데이터셋 |
| **Spaces** | 모델을 웹에서 바로 써보는 데모 앱 |

## 2. 준비
```bash
pip install huggingface_hub
```
1. 회원가입 → **Settings → Access Tokens**에서 토큰 발급
2. 토큰을 환경변수 `HF_TOKEN`에 저장

```python
import os
from huggingface_hub import InferenceClient

client = InferenceClient(api_key=os.environ["HF_TOKEN"])
```

## 3. 예제 파일

### v08_02_llm.py : 텍스트 생성 (LLM)
```python
completion = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-V3.2",
    messages=[{"role": "user", "content": q}],
)
print(completion.choices[0].message.content)
```
- OpenAI와 같은 `chat.completions` 방식으로 호출

### v08_03_llm.py : 이미지 생성 (Text-to-Image)
```python
client = InferenceClient(provider="fal-ai", api_key=os.environ["HF_TOKEN"])
image = client.text_to_image(q, model="black-forest-labs/FLUX.1-dev")
image.save("./tti_result.jpg")
```
- 결과는 `PIL.Image` 객체 → `.save()`로 저장
- `provider`: 실제로 모델을 돌려주는 외부 업체 (fal-ai, together 등)

## 4. 주의: 사용량(크레딧)
- `InferenceClient`는 **Inference Providers**(외부 서버)를 사용하며 사용량이 크레딧으로 차감됨
- 무료 계정은 매달 받는 크레딧이 아주 적음 (약 $0.10)
- 크레딧을 다 쓰면 **`402 Payment Required`** 오류 발생
  - 해결: 다음 달까지 기다리기 / 크레딧 충전·PRO 구독 / 작은 모델은 `transformers`로 내 컴퓨터에서 실행
- 남은 크레딧 확인: https://huggingface.co/settings/billing
