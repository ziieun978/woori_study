import pyfiglet
from termcolor import colored

# pyfiglet + colored를 동시에 적용된 문자를 만들어주세요
# 적용된 문자 변수 이름 : py_colored_sentece

py_colored_sentence = colored(pyfiglet.figlet_format("Hello"), "red")
print(py_colored_sentence)

py_colored_sentence = pyfiglet.figlet_format("Hello")
color_text = colored(py_colored_sentence, "red")
print(color_text)