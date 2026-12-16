# 07. Groq API (LLM 챗봇)

## 1. Groq란?
- LLM(대형 언어 모델)을 **아주 빠르게** 실행해 주는 클라우드 서비스
- 무료 계정으로도 사용 가능 (분당·일일 요청 수 제한 있음)
- OpenAI와 같은 `chat.completions` 방식이라 코드가 거의 같음
- 사이트: https://console.groq.com

## 2. 준비
```bash
pip install groq python-dotenv termcolor pyfiglet
```
1. https://console.groq.com 가입 → **API Keys**에서 키 발급
2. 프로젝트 폴더에 `.env` 파일을 만들고 키 저장
   ```
   GROQ_API_KEY=발급받은키
   ```
3. 코드에서 불러오기
   ```python
   from dotenv import load_dotenv
   load_dotenv()
   client = Groq(api_key=os.getenv("GROQ_API_KEY"))
   ```
- `.env`는 `.gitignore`에 들어 있어서 GitHub에 올라가지 않음

## 3. 예제 파일

### v07_02_basic_call.py : 질문 1번 보내기
```python
res = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[{"role": "user", "content": "한 문장으로 자기소개 해줘"}]
)
print(res.choices[0].message.content)
```
- 답변 위치: `res.choices[0].message.content`
- `termcolor.colored(글자, "yellow")` → 터미널 글자 색 바꾸기

### v07_03_chatbot_1.py : 대화 기억하는 챗봇
```python
messages = []
while True:
    q = input("나: ")
    if q == "exit":
        break
    messages.append({"role": "user", "content": q})
    res = client.chat.completions.create(model="openai/gpt-oss-20b", messages=messages)
    answer = res.choices[0].message.content
    messages.append({"role": "assistant", "content": answer})
```
- LLM은 이전 대화를 스스로 기억하지 못함 → **대화 기록(`messages`)을 매번 통째로 보내야** 이어서 대화 가능

### v07_03_chatbot_2.py : 성격 정하기 + 꾸미기
```python
messages = [{"role": "system", "content": "너는 아주 친절한 AI 전문가야 ..."}]
```
- `pyfiglet.figlet_format("HIIIII")` → 터미널에 큰 아스키 아트 글자

### v07_04_chatbot.py
- 아직 비어 있음

## 4. 핵심 정리

### role 3가지
| role | 누구 | 용도 |
|---|---|---|
| `system` | 개발자 | AI의 성격·규칙·말투 지정 (맨 앞에 1번) |
| `user` | 사용자 | 질문 |
| `assistant` | AI | AI의 이전 답변 (기록용) |

### temperature
| 값 | 결과 |
|---|---|
| 0 ~ 0.3 | 매번 비슷하고 정확한 답 (정보, 코드) |
| 0.7 | 적당히 다양한 답 (일반 대화) |
| 1 이상 | 창의적이지만 엉뚱해질 수 있음 |

### 모델
- `openai/gpt-oss-120b`: 크고 똑똑함, 조금 느림
- `openai/gpt-oss-20b`: 작고 빠름 → 챗봇 연습용
- 사용 가능한 모델 목록: https://console.groq.com/docs/models

## 5. 팁
- **대화가 길어질수록** 보내는 기록이 커져서 느려지고 사용량(토큰)이 늘어남 → 오래된 기록은 잘라내기도 함
- `429 Too Many Requests` 오류 = 요청 한도 초과 → 잠시 후 다시 시도
- `api_key` 오류가 나면 `.env` 위치(실행 폴더 기준)와 변수 이름 철자 확인
- 키는 절대 코드에 직접 쓰지 않기
