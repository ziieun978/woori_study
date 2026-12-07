# 인덱싱 & 슬라이싱
colors = ["red", "green", "blue"]
# 순서 0
# 수정 가능
# 중복 허용

# print(colors[0])
# red

# print(colors[-1])
# blue

# 값 변경 * 주요 메서드
# colors[-1] = "black"
# print(colors)
# ['red', 'green', 'black']

# colors.append("pink")
# print(colors)
# ['red', 'green', 'black', 'pink']
 
# colors.insert(0, "white")
# print(colors)
# 
# colors.remove("white")
# print(colors)
 
numbers = [6, 3, 9, 1, 5]
numbers.sort() #오름차순 정렬
print(numbers)

# numbers.sort(reverse=True) #내림차순 정렬
# print(numbers)

numbers.reverse() #순서 뒤집기
print(numbers)

print(3 in numbers)
