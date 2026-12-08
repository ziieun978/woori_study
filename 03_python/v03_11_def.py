import pyfiglet

def print_figlet(sentence: str) -> None:
    """
    입력된 문자열을 pyfiglet 형식으로 출력    
    \n py_sentence = pyfiglet.figlet_format(sentence)
    \n 매개 변수 : sentence (str)
    반환값 : None    
    """
    sentence = pyfiglet.figlet_format(sentence)
    print(sentence)

# def print_figlet(sentence):
#     py_sentence = pyfiglet.figlet_format(sentence)
#     print(py_sentence)

print_figlet("Hello")
# 재사용
# print_figlet("Python")
# print_figlet("World")
# print_figlet("Good")


    