import pyfiglet


# def print_figlet(sentence: str) -> None:
#     """
#     입력된 문자열을 pyfiglet 형식으로 출력    
#     \n py_sentence = pyfiglet.figlet_format(sentence)
#     \n 매개 변수 : sentence (str)
#     반환값 : None    
#     """
#     sentence = pyfiglet.figlet_format(sentence)
#     print(sentence)

def print_figlet(sentence: str) -> str:
    """
    입력된 문자열을 pyfiglet 형식으로 출력    
    \n py_sentence = pyfiglet.figlet_format(sentence)
    \n 매개 변수 : sentence (str)
    반환값 : None    
    """
    py_sentence = pyfiglet.figlet_format(sentence)
    # print(sentence)
    return py_sentence


print_figlet("Hello") # 값이 안나옴

# 값이 출력되도록 만들기
print(print_figlet("Hello")) # -print로 감싸기

result = print_figlet("Hello")
print(result) # -변수에 담아서 출력도 가능


    