# # Level 5 — String & Character Logic

# # Q37. Print Characters with Index

# text="Python" 
# c=0
# for i in range(len(str(text))):
#     print(i,text[i])




# # question-38

# text="Python ef"
# c=0
# for i in range(len(text)):
#     c+=1

# print(c)





# # question-39

# text="Hello  WOrld"
# c=0
# d=0
# for i in range(len(text)):
#     if text[i] in "aAeEiIoOuU":
#         c+=1
#     else:
#         d+=1
# print("Vewels =",c)
# print("Consonants =",d)






# text=input("Enter a word:")
# d=input("Enter a letter: ")
# c=0
# for i in range(len(text)):
#     if text[i] in d:
#         c+=1
# print(c)






# # question-41

# text="programming"
# s="g"
# c=0

# for i in range(len(text)):
#     if text[i] == s:
#         c=i
#         break
# if text[i] !=s :
#     print("Output: Not Found")
# else:
#     print("Output:",c)





# question-42

# text="PyThOn"
# c=0
# d=0
# for i in range(len(text)):
#     if text[i].isupper():
#         c+=1
#     elif text[i].islower():
#         d+=1
# print("Uppercase =",c)
# print("Lowercase =",d)







# # question-43

# text="ABC"
# c=0

# for i in range(len(text)):
#     print(ord(text[i]))







# # question-44

# text="education"
# c=""

# for i in range(len(text)):
#     if text[i] in "AaEeIiOoUu":
#         continue
#     c= c+text[i]
# print(c)





# question-45


# text="Python"
# c=len(text)
# mid=c/2
# for i in range(c):
#     if i==mid:
#         print(text[i])







# # question-46

# text="PythonCode"
# c=len(text)
# mid=c/2
# a=""
# b=""
# for i in range(len(text)):
#     if i<mid:
#         a=a+text[i]
#     else:
#         b=b+text[i]
# print(a)
# print(b)







# question-47

# text="PROGRAM"
# d=len(text)
# e=d/2
# a=""
# b=""
# c=""
# for i in range(len(text)):
#     if i<e-1:
#         a+=text[i]
#         print(a)
#     elif i==int(e):
#         b+=text[i]
#         print(b)
#     elif i>e:
#         c+=text[i]
#         print(c)
# print(a,b,c)






# # question-48

# text = input("Enter a string: ")

# flag = True

# for i in range(len(text)//2):
#     if text[i] != text[len(text)-1-i]:
#         flag = False
#         break

# if flag:
#     print("Symmetric")
# else:
#     print("Not Symmetric")




# question-49

# text=input("Enter a word: ")
# c=""
# for i in range(len(text)-1,-1):
#     c=c+text[i]
# if c==text:
#     print("Symmetric")
# else:
#     print("Non Symmetric")









# text="ABCD"
# a=text[::-1]
# # print(a)
# if a==text:
#     print("Symmetric")
# else:
#     print("NON Symmetric")







# # question-50

# text="ABCDEFGH"
# c=""
# for i in range(len(text)):
#     if i%2==0:
#         c+=text[i]
# print(c)





# question-51

# text="Python"
# a=0
# b=0
# for i in range(len(text)):
#     if i%2==0:
#         a+=1
#     else:
#         b+=1
# print("Even Index =",a)
# print("Odd Index =",b)




# question-52

# text="ABCD"
# a=text[::2]
# print(a)
a="ABCD"
t=""
for i in range(0,len(a),2):
    t=t+a[i+1]+a[i]
print(t)