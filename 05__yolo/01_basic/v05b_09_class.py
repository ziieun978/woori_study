from ultralytics import YOLO

model = YOLO("yolo11n.pt")
# print(model.names)
# , person:0, car:2
model(
    "05__yolo/01_basic/yolo_09_input.jpg",  
    classes=[0, 2],
    save=True,
    iou=0.01
    # 겹친 이미지 결과 이미지 표시여부
)

# -입력 이미지에서 사람, 자동차만 탐지될 수 있도록