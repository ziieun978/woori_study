import cv2
from ultralytics  import YOLO

# 1. 모델 로드
model = YOLO("yolo11n-cls.pt")

# print(model.names)

# 2. 모델 추론
# model("추론한 이미지 경로 입력")
result = model("05__yolo/01_basic/cls_input.jpg")

# 3. 결과 시각화
result_image = result[0].plot()

# 4. 결과 이미지 저장
output_path = "./result_image.jpg"
cv2.imwrite(output_path, result_image)
print("결과 저장 완료")
