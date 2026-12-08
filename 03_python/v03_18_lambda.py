import pyfiglet

# 람다 양식
# 함수명 = lambda 매개변수 : 반환값

# def add(a,b):
#     return a+b

# print(add(5, 5))
# # 10


# add = lambda a,b : a + b
# print(add(5, 5))

# def decotate_text(text):
#     return pyfiglet.figlet_format(text)

# print(decotate_text("Good daaaaay!!!"))

# decotate_text() 함수를 람다함수로 만들어주세요

decotate_text = lambda text: pyfiglet.figlet_format(text)
print(decotate_text("Lambda"))
