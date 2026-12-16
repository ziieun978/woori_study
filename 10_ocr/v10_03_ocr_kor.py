# 한글 텍스트 이미지 인식
# 한글 + 영어 텍스트 이미지 인식
import pytesseract
from PIL import Image

# 1. Tesseract 실행 파일 경로 지정
pytesseract.pytesseract.tesseract_cmd = "C:/Program Files/Tesseract-OCR/tesseract.exe"

# 2. 이미지 불러오기
image = Image.open("10_ocr/ocr_kor.jpg")
image_kor_eng = Image.open("10_ocr/ocr_kor_eng.jpg")

# 3. OCR 수행
results = pytesseract.image_to_string(
    image,
    lang="kor"
)

results_kor_eng = pytesseract.image_to_string(
    image_kor_eng,
    lang='eng+kor'
)
# 4. 결과 출력
print("==============")
print(results)
print("==============")

print("==============")
print(results_kor_eng)
print("==============")
