from transformers import pipeline
from deep_translator import MyMemoryTranslator


def trans_ko_to_en(sentence):
    translated_sen = MyMemoryTranslator(source="ko-KR", target="en-US").translate(sentence)
    return translated_sen

# 1. 요약 파이프라인 생성
summarizer = pipeline("summarization", model="eenzeenee/t5-base-korean-summarization")

# 2. 요약할 원문
text = """
현대 사회에서 디지털 기기의 보급이 급격히 확대되면서 사람들은 시공간적 제약 없이 방대한 정보에 손쉽게 접근할 수 있게 되었지만, 동시에 검증되지 않은 정보의 무분별한 확산과 확증 편향의 심화로 인해 합리적 의사소통이 저해되는 부작용도 나타나고 있다.

"""
# 3. 요약 실행
summary = summarizer(
    "summarize: "+
    text,
    min_length=20,
    max_length=70,
    do_sample=False
)

# 4. 결과 출력
sum_text = summary[0]['summary_text']
print(f"요약된 문장 : {sum_text}")

en_sum_text = trans_ko_to_en(sum_text)
print(f"번역된 문장 : {en_sum_text}")