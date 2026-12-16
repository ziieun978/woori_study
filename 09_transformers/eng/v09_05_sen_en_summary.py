from transformers import pipeline
from deep_translator import MyMemoryTranslator


def trans_en_to_ko(sentence):
    translated_sen = MyMemoryTranslator(source="en-US", target="ko-KR").translate(sentence)
    return translated_sen

# 1. 요약 파이프라인 생성
summarizer = pipeline("summarization", model="t5-small")

# 2. 요약할 원문
text = """
Although working from home offers employees greater flexibility in managing their daily schedules and saves them hours of exhausting commuting time, many companies are now encouraging a return to the office because they believe that face-to-face collaboration sparks creativity and strengthens team culture in ways that virtual meetings simply cannot replicate.

"""
# 3. 요약 실행
summary = summarizer(
    text,
    min_length=50,
    max_length=70,
    do_sample=False
)

# 4. 결과 출력
sum_text = summary[0]['summary_text']
print(f"요약된 문장 : {sum_text}")
# 요약된 문장 : many companies are encouraging a return to the office because they believe that face-to-face collaboration sparks creativity and strengthens team culture in ways that virtual meetings simply cannot replicate . virtual meetings are a way of promoting creativity and fostering team culture .

kr_sum_text = trans_en_to_ko(sum_text)
print(f"번역된 문장 : {kr_sum_text}")