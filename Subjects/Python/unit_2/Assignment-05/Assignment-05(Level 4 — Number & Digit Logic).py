# Level 4 — Number & Digit Logic

# # question-23

# num=int(input("Enter any number:"))
# num=str(num)
# a=len(num)
# c=0
# for i in range(1,a+1):
#     c=0+i
# print(c)
    








# # question-24
# num=123234
# a=len(str(num))
# c=0
# for i in range(1,a):
#     c=c+i
# print(c)








# # question-25

# num=234
# c=1
# for i in str(num):
#     c=c*int(i)
# print(c)








# # question-26

# num=1312234544543463
# c=0
# for i in str(num):
#     if int(i)%2==0:
#         c=c+1
# print(c)







# # question-27

# num=23223233243
# c=0
# for i in str(num):
#     if int(i)%2==0:
#         c=c+int(i)
# print(c)







# # question-28

# num=58321
# store=""
# c=0
# for i in range(len(str(num))):
#     largest_digit=num%10

#     if largest_digit>c:
#         c=largest_digit

#     num=num//10
# print(c)








# # question-29

# num=58321
# store=""
# c=9
# for i in range(len(str(num))):
#     smallest_digit=num%10

#     if c<smallest_digit:
#         c=smallest_digit

#     num=num%10
# print(c)





# question-30

# num=2345
# c=0
# s=""
# for i in range(len(str(num))):
#     d=num%10
#     c=c*10+d
#     num=num//10
# print(c)



# question-31

# num=1221
# c=0
# d=""
# p=num
# for i in str(num):
#     d=num%10
#     c=c*10+d
#     num=num//10
#     print(c)
# if p==c:
#     print("Palindrome")
# else:
#     print("Non Palindrome")





# question-32

# num=int(input("Enter a number:"))
# target = int(input("Enter a digit:"))

# count=0
# for i in range(len(str(num))):
#     d=num%10
#     if d==target:
#         count+=1
#     num=num//10
# print(count)







# question-33

# num = int(input("Enter a number: "))

# for i in range(num):
#     if num < 10:
#         break
#     num = num // 10

# print("First digit:", num)





# question-34





# question-35

# num=int(input("Enter a number: "))
# # num=8486787831891
# c=0
# for i in range(len(str(num))):
#     c=int(num)%10
#     (num)=num/10
#     print((c),i+1)






# question-36

# num=153
# num=144
# p=num
# c=0
# for i in range(num):
#     d=num%10
#     d=d**3
#     c=c+d
#     num=num//10
# if c==p:
#     print("Armstrong Number")
# else:
#     print("Not Armstrong Number")




