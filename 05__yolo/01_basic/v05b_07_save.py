from ultralytics import YOLO

# 1. 모델 로든
model = YOLO("yolo11n.pt")

# 2. 모델 추론
model("05__yolo/01_basic/det_input.jpg" ,save=True)