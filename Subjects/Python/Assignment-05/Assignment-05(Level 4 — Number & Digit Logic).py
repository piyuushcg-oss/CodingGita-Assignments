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
# if p==c:
#     print("Palindrome")
# else:
#     print("Non Palindrome")