# zip() 함수를 사용하여 두 개의 리스트를 병렬로 순회할 수 있습니다.
names = ["뽀삐", "뽀로로", "루피"]
scores = [95, 88, 100]

# for name, score in zip(names, scores):
#     print(f"{name}: {score}점")
    # 뽀삐: 95점
    # 뽀로로: 88점
    # 루피: 100점
   
# pairs =list(zip(names, scores))
# print(pairs)
# [('뽀삐', 95), ('뽀로로', 88), ('루피', 100)]
    
pairs =dict(zip(names, scores))
print(pairs)
# {'뽀삐': 95, '뽀로로': 88, '루피': 100}

