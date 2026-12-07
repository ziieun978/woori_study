mix = [1, "Hello", 3.14, True]

# for item in mix:
#     print(item)
    # 1
    # Hello
    # 3.14
    # True

for index, item in enumerate(mix):
    print(index, item)
    # 0 1
    # 1 Hello
    # 2 3.14
    # 3 True
    print(f"index : {index}, item: {item}")
    # index : 0, item: 1
    # index : 1, item: Hello
    # index : 2, item: 3.14
    # index : 3, item: True