from transformers import pipeline

# 1. 감정 분석 파이프라인 생성
classifier = pipeline("sentiment-analysis", model="tabularisai/multilingual-sentiment-analysis")

# 2. 분석할 문장 입력
# text = "I'm feeling really great today"
text = "식어버린 찻잔만 물끄러미 바라보던 그는 한참 동안 고개를 들지 못했다."


# 3. 감정 추론
results = classifier(text)

# 4. 결과 확인
print(f"감정 분석 결과 : {results[0]['label']}")
print(f"감정 분석 점수 : {results[0]['score']:.4f}")
# 감정 분석 결과 : Negative
# 감정 분석 점수 : 0.4626
