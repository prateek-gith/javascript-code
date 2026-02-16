# a=10

# b = "prateek" if a>10  else "Yadav"
# print(b)

# if a>10:
#     print("prateek")
# else:
#     print("Yadav")


# a=10
# b=10

# a = [1,2,3]
# b= [1,2,3]
# print(a is b)
# a.pop(1)
# print(a)

# a[:0] = [9]

# print(a)


# def flatedarray(arr):
#     newar = []
#     if type(arr) == list:
#         for i in arr:
#             if type(i) == list:
#                 newar = newar + flatedarray(i)
#             else:
#                 newar.append(i)
#         return newar
#     else:
#         return "not list"

# anothr_array = [1,2,3,[4,5],6,[7,8,[9,0]]]
# print(type(anothr_array))

# print(flatedarray(anothr_array))



arr = ["a","b","c","d","e"]

# for index,value in enumerate(arr):
#     print(index, value)
    
    
dict1 = {
    "a" : "A",
    "b" : "B",
    "c" : "C",
    "d" : "D"
}


# for key in list(dict1.keys()):
#     if "e" not in dict1.keys():
#         dict1.update({'e':"E"})
# else:
#     print("else")
        
# print(dict1)


# list1 = [1,2,3,4]
# for i in list1:
#     if i == 2:
#         list1.remove(i)

# print(list1)

# def argwith(*args):
#     return args


# print(argwith(10))
# print(argwith(10,20))
# print(argwith(10,20,30))


# a = lambda x : x*x
# b = a(2)
# print(b)

# c = a(3)
# print(c)

# userLog = True
# userDebit = False

# if userLog and userDebit :
#     print("User is logged in and has debit card")
# else:
#     print("User is not logged in or does not have debit card")


# for i in range(0,5):
#     print(" " * (5-i-1), end="")
#     print("*"*(i*2+1))


# for i in range(20):
#     for j in range(2,i):
#         if i%j == 0:
#             # print(f"{i} is prime")
#             break
#     else:
#         print(f"{i} is prime")

import random
arr = [1,2,3,4]
# print(random.choice(arr))
