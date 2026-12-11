# Section A — Basic Function Practice

# question-01

# ================================
#    Welcome to Python Programming
#        Let's learn Functions!
# ================================


# def display_welcome():
#     print(f"======================================")
#     print(f"  Welcome to Python Programming")
#     print(f"      Let's learn Function!")
#     print(f"======================================")
# display_welcome()



# # # question-02

# def display_student_card(name, age, course):
#     print(f"+----------------------------------------+")
#     print(f"|             STUDENT CARD               |")
#     print(f"+----------------------------------------+")
#     print(f"|  Name  : {name}                         |")
#     print(f"|  Age   :{age}                             |")
#     print(f"|  Age   :{course}                            |")
#     print(f"+----------------------------------------+")
# display_student_card("Rohan","18","Goa")




# # question-03

# def calculate_square(a):
#     print("Square:",a**2)
#     print("Cube:",a**3)
#     print("Double:",a*2)
# calculate_square(4)





# # question-04

# def calculate_simple_interest(a,b,c):
#     print(f"Principal:",{a})
#     print(f"Rate: {b}%")
#     print(f"Time: {c} years")
#     q=a*b*c//100
#     print(f"Simple Interest: {q}")
#     t=a+q
#     print(f"Total Amount: {t}")
# calculate_simple_interest(5000,5,2)






# question-05


# def check_num(a):
#     if a % 2==0:
#         print("Even")
#     else:
#         print("Odd")
# check_num(3)






# # question-06

# def find_largest(number_1, number_2):
#     if(number_1>number_2):
#         print(number_1)
#     else:
#         print(number_2)
# find_largest(21,23)






# # question-07
# def  a(celsius):
#     return(9/5)*(celsius+32)
# def b(fahrenheit):
#     return(int((5/9)*(fahrenheit-32)))
# print(b(32))





# question-08

# def calculate_sum_1(a, b):
#     print(a + b)


# def calculate_sum_2(a, b):
#     return a + b

# print(calculate_sum_1(10,20))
# print(calculate_sum_2(10,20))

# p=calculate_sum_2(10,20)
# q=p*2
# print(q)




# # question-09

# def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
#     a=mark_1+mark_2+mark_3+mark_4+mark_5
#     b=a/5
#     return (f"Total Marks: {a} \nPercentage: {b}%")
# print(calculate_result(75,80,65,90,70))





# # question-10
# def rectangle_details(length, breadth):
#     a=length*breadth
#     b=2*(length+breadth)
#     return(f"Area: {a} \nPerimeter: {b}")
# print(rectangle_details(10,5))




# # question-11

# def greet_user(name, message="Welcome to Python!"):
#     print(f"Hello {name}!")
#     print(message)
#     print()

# greet_user("Rahul", "Good Morning!")
# greet_user("Priya")
# greet_user("Aman", message="Keep Learning!")





# # question-12

# def calculate_electricity_bill(units, rate=7):
#     bill=units*rate
#     return bill
# print(calculate_electricity_bill(100))





# # question-13

# def calculate_salary(basic_salary, bonus=2000, deduction=500):
#     Final_Salary=basic_salary+bonus-deduction
#     return Final_Salary
# print (calculate_salary(25000))
# print (calculate_salary(25000, 3000)) 
# print (calculate_salary(25000, 3000, 1000))
# print (calculate_salary(basic_salary=25000, deduction=800, bonus=4000))





# Section D — Applying Functions with Previously Learned Topics

# # question-14
# # number=4826
# def count_digits(number):
#     c=0
#     while number!=0 and number>0: 
#         d=number%10
#         c+=1
#         number=number//10
#     return c
# print(count_digits(3))






# # question=15

# def sum_of_digits(number):
#     c=0
#     while number!=0 and number>0:
#         d=number%10
#         c=c+d
#         number=number//10
#     return c
# print(sum_of_digits(123))







# # question-16

# def reverse_number(number):
#     c=""
#     while number!=0 and number>0:
#         d=number%10
#         c+=str(d)
#         number=number//10
#     return c
# print(reverse_number(123))





# # question-17

# def is_palindrome(number):
#     c=""
#     p=number
#     while number!=0 and number>0:
#         d=number%10
#         c+= str(d)
#         number=number//10
#     if int(c)==p:
#        return True
#     else:
#         return False    
# print(is_palindrome(121))






# # question-18

# def is_prime(number):
#     if number<=1:
#         return False
#     c=0
#     for i in range(1,number+1):
#         if number%i==0:
#             c+=1
#     if c==2:
#         return True
#     else:
#         return False
# print(is_prime(3))




# # question-19

# def display_primes(start, end):
#     t=""
    
#     if start <=1 or end<=1:
#         return False
#     for i in range (start,end+1):
#         c=0
#         for j in range(1,i+1):
#             if i%j==0:
#                 c+=1
#         print(i,c)
#         if c==2:
#             t=t+str(i)+" "
#     return t
# result=display_primes(2,10)
# print(result)