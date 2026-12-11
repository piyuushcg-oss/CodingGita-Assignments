# Section A — Predict the Output (Q1–Q18)

# # question-01

# def show_number():
#     number = 5
#     number = number + 1
#     print(number)

# show_number()
# show_number()

# # output:- 6 , 6




# # question-02

# number = 100

# def show_number():
#     number = 50
#     print("Inside:", number)

# show_number()
# print("Outside:", number)


# # output:- Inside: 50, Outside: 100







# # question-03

# college = "ABC College"

# def display():
#     print("Welcome to", college)

# display()
# print(college)

# # output:- Welcome to ABC College
# # ABC College





# # question-04

# x = 10

# def demo():
#     x = 20
#     print(x)
    

# demo()

# # output:- 20





# question-05

# x = 10

# def demo():
#     print(x)
#     local_x = 20
#     print(local_x)

# demo()
# print(x)





# question-06

# score = 15

# def update_score():
#     global score
#     score = score + 5
#     print("Inside:", score)

# update_score()
# print("Outside:", score)



# # OUTPUT:-
# Inside: 20
# Outside: 20







# QUESTION-07


# def first():
#     value = 10
#     print(value)

# def second():
#     value = 25
#     print(value)

# first()
# second()
# first()








# # question-08


# if True:
#     message = "Python is easy"

# print(message)






# # question-09


# for number in range(4):
#     pass

# print(number)


# # output:- 3






# question-10


# number = 100

# for number in range(2, 5):
#     pass

# print(number)

# # output:--  4




# # question-11

# for count in range(0):
#     pass

# print(count)

# # reason :-  range is 0 so loop does not ran;









# # question-12

# count = 1

# while count <= 4:
#     last_value = count * 2
#     count += 1

# print(last_value)

# # output:-8






# question-13


# count = 5

# while count < 5:
#     result = count * 10

# print(result)

# # reason:-  count < 5 is a reason that code does not run 






# # question-14

# def calculate():
#     for number in range(3):
#         pass

#     print(number)

# calculate()

# output:--  2





# question-15
 
# def calculate():
#     result = 25
#     print(result)

# calculate()
# print(result)

# # reason of 





# # question-16

# def outer():
#     number = 40

#     def inner():
#         print(number)

#     inner()

# outer()





# # question-17

# value = 100

# def outer():
#     value = 50

#     def inner():
#         value = 20
#         print("Inner:", value)

#     inner()
#     print("Outer:", value)

# outer()
# print("Global:", value)


# # Inner: 20
# # outside:50
# # global:100






# # question-18

# def outer():
#     count = 5

#     def inner():
#         nonlocal count
#         count = count + 3
#         print("Inner:", count)

#     inner()
#     print("Outer:", count)

# outer()

# # Inner:8
# # outer:8





# question-19

def greet_student():
    student_name:"Rahul"
    print("Welcome to Python, Rahul!")
print(greet_student())





























# # question-30

# def bank_account(balance):
#     balance==5000
#     def deposit(amount):
#         nonlocal balance
#         balance=balance+amount
#         return(f"Deposit amount:{amount},and current balance:{balance}")
#     def withdraw(amount):
#         nonlocal balance
#         balance=balance-amount
#         return(f"Withdraw amount:{amount}, and current balance:{balance}")
#     print(deposit(500))
#     print(withdraw(200))
#     return(balance)
# print(bank_account(5000))






























# c=0
# def fun(number):
#     global c
#     if number==5:
#         return
#     c+=number 
#     print(c)
#     fun(number+1)
# fun(1)
# # print(c)

