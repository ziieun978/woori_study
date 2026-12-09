import matplotlib.pyplot as plt
from PIL import Image, ImageEnhance, ImageOps, ImageFilter  # 이미지 증강

# 1. 이미지 불러오기
img = Image.open("04_data/captured_images/pexels-daria-biienko-2161898835-40600261.jpg")
img = img.convert("RGB") # RGBA => RGB, A : 투명 채널

# 2. 이미지 증강 - 회전
img_rotated = img.rotate(90)

# 3. 이미지 증강 - 밝기 조절
enhancer = ImageEnhance.Brightness(img)
img_brightrenss = enhancer.enhance(0.5) # 밝기 50% 설정

# 4. 이미지 증강 - 좌우 반전
img_flip = ImageOps.mirror(img)

# 실습
img_gray = ImageOps.grayscale(img)

enhancer_sharp = ImageEnhance.Sharpness(img)
img_sharp = enhancer_sharp.enhance(2.0)

# 5. 시각화
fig, ax = plt.subplots(2, 3, figsize= (20, 10))



# 5-1. 원본
ax[0,0].imshow(img)
ax[0,0].axis('off')
ax[0,0].set_title("Original")

# 5-2. 회전
ax[0,1].imshow(img_rotated)
ax[0,1].axis('on')
ax[0,1].set_title("Rotated 90")

# 5-3. 밝기
ax[0,2].imshow(img_brightrenss)
ax[0,2].axis('on')
ax[0,2].set_title("Brightness")

# 5-4. 좌우 반전
ax[1,0].imshow(img_flip)
ax[1,0].axis('off')
ax[1,0].set_title("Filp")

# test
ax[1,1].imshow(img_gray, cmap="gray", vmin=0, vmax=255)
ax[1,1].axis('off')
ax[1,1].set_title('Grayscale')

ax[1,2].imshow(img_sharp)
ax[1,2].axis('off')
ax[1,2].set_title('Sharp')

plt.show()

# 6. 이미지 저장
img_rotated.save("./img_rotated.jpg")
img_brightrenss.save("./img_brightrenss.jpg")
img_flip.save("./img_flip.jpg")

print("저장완료")

# 시각화 창에서 비워져있는 2칸을 이미지로 채우기
