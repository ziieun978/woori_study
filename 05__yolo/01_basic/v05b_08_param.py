from ultralytics import YOLO

# 1.모델 로드
model = YOLO("05__yolo/01_basic/make_cls_yolo_model/expression_model/runs/classify/exp1/weights/best.pt")

# 2. 모델 추론
model("1797213227579_8jm5k9.jpg",save=True, conf=0.1, max_det=3, save_txt=True, visualize=True)