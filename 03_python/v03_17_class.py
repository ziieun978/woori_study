# 클래스 : 객체를 만드는 설계도
# 생성자 : 객체 생성 시 자동 실행
# 속성 : 객체가 가진 값
# 메서드 : 클래스 안에서 정의한 함수
# 객체 : 클래스로 만든 제품

# # 클래스 정의 - (붕어빵 만들기)
# class Bbang:
#     def __init__(self, flavor, price): #생성자
#         self.flavor = flavor    #속성
#         self.price = price      #속성
    
#     def introduce(self):
#         print(f"이건 {self.flavor} 붕어빵이고, 가격은 {self.price}원입니다.")

# # 객체 생성 - 클래스로 제품 만들기
# red_been = Bbang("팥", 300)

# # 메서드 호출
# red_been.introduce()
# # 이건 팥 붕어빵이고, 가격은 300원입니다.




# 이번 시간까지 진행
    # 자유롭게 클래스 생성
    # 타입 힌트, 반환 힌트, 독스트링
    # 속성 3, 메서드 2, 객체 2, 메서드 호출 2
    

    
# 클래스 정의
class Food:
    """
    음식 메뉴 이름과 개수당 가격을 소개합니다
    food_name(str), count(int), price(int) 입니다.
    
    
    """
    def __init__(self, food_name, count, price): # 생성자
        self.food_name = food_name  # 속성
        self.count = count          # 속성
        self.price = price          # 속성
    
    def introduce(self):
        print(f"이건 {self.food_name}이고, {self.count}개에 {self.price}원 입니다.")

    def total_price(self, quantity:int) -> int:
        return self.price * quantity
        
# 객체 생성 클래스로 제품 만들기
hamburger = Food("햄버거", 1, 5700)
pizza = Food("조각피자", 2, 39900)

# 메서드 호출
hamburger.introduce()
pizza.introduce()
print(f"{hamburger.food_name} {hamburger.count}세트: {hamburger.total_price(1)}원")
print(f"{pizza.food_name} {pizza.count}판: {pizza.total_price(2)}원")
        
