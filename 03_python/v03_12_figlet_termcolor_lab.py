import pyfiglet
from termcolor import colored

# pyfiglet + colored를 적용한 함수 정의 후 호출
# 1. 타입 힌트, 2. 반환 힌트, 3. 독스트링 설정

# def print_colored_figlet(sentence: str, color: str) -> None:
def print_colored_figlet(sentence: str, color: str = "white", back_color: str = "on_black") -> None:
    """
    입력된 문자열을 pyfiglet으로 바꾸고 색을 적용해 출력
    \n 매개 변수: sentence (str), color (str)
    \n 반환값: None -출력만 수행

    """
    py_sentence = pyfiglet.figlet_format(sentence)
    # colored_sentence = colored(py_sentence, color)
    # print(colored_sentence)
    colored_sentence = colored(py_sentence, color, back_color)
    print(colored_sentence)

print_colored_figlet("HI", "red", "on_yellow")
print_colored_figlet("GOOD", "green")
