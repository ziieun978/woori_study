from sahi.predict import get_sliced_prediction
from sahi import AutoDetectionModel
# 가상환경 sahi 설정
# 1. 모델 경로
model_path = "yolo11n.pt"
# 2. 모델 로드
detection_model = AutoDetectionModel.from_pretrained(
    model_type="ultralytics",
    model_path=model_path,
    confidence_threshold=0.4
)

# 3. 모델 추론
results = get_sliced_prediction(
    "demo_data/small-vehicles1.jpeg",
    # "05__yolo/02_advance/sahi_people.jpg",
    detection_model,
    slice_height=500,
    slice_width=500,
    overlap_height_ratio=0.1,
    overlap_width_ratio=0.1
)

# 4. 결과 저정
results.export_visuals(export_dir="sahi/")

# 5. 탐지 개수 출력
print(f"탐지 수 : {len(results.object_prediction_list)}")
print("실행완료")