name = "king"
age = 25

# 기존 방식
# print("저는", name, "이고 나이는", age, "살입니다.")
# 저는 king 이고 나이는 25 살입니다.

# f-string 방식 (권장)
# print(f"저는 {name}이고 나이는 {age}살입니다.")
# 저는 king이고 나이는 25살입니다.

# 표현식 
# a = 5
# b = 10
# print(f"{a} + {b} = {a + b}")  # 5 + 10 = 15

# 포맷 지정
print(f"소수점 2자리 : {3.141592:.2f}") # 소수점 2자리 : 3.14

# .format() 방식
print("저는 {}입니다. 나이는 {}살입니다.".format(name, age))
# 저는 king입니다. 나이는 25살입니다.


