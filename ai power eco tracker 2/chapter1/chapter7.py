#### LOOPS:::::

#while loop

'''i = 1

while(i<50):
    print(i)
    i+=1   '''

'''l = ["harry", "carry", "marry", "parry"]    

i = 0
while(i<len(l)):
    print(l[i])
    i += 1  '''

#for loop

# for loop in list

'''l = ["harry", "carry", "marry", "parry"]

for i in l:
    print(i) '''

# for loop in tuples
'''t = (1, 2, 3, 4, 5)
for i in t:
    print(i) '''

# for loop in string

'''s = "harry"

for i in s:
    print(i) '''

# for loop and else

'''l = ["harry", "carry", "marry", "parry"]
for items in l:
    print(items)
else:
    print("no item left")      '''


# break statement

'''for i in range(100):
    print(i)
    if(i==50):
       break
    print(i)  '''

# continue statement
'''for i in range(100):
    if(i==50):
       continue
    print(i) '''


'''n = int(input("enter the number: "))

for i in range(11):
    print(f"{n} * {i} = {n*i}") '''



'''l = ["harry", "subham", "sachin", "rahul"]
for name in l:
    if(name.startswith("s")):
        print(f"hello {name}")    '''

'''n = int(input("enter the number:"))
i = 0
while(i<11):
    print(f"{n} * {i} = {n*i}")
    i += 1 '''

#prime number

'''n = int(input("enter the number:"))

#for i in range(2,n):
if(n % 2) == 0:
    print("it is not a prime number")
    
else:    
    print("it is a prime number")    '''


'''n = int(input("enter the number:"))
sum = 0
i = 0

while(i<=n):
    sum += i
    i += 1
print(sum)    '''

# factorial of a number
'''n = int(input("enter the number:"))

product = 1
for i in range(1,n+1):
    product *= i
print(f" the factorial of {n} is {product}") '''

'''n =3

  *
 ***
*****
'''

'''n = int(input("enter the number :"))
for i in range(1,n+1):
    print(" " * (n-i),end="")
    print("*" * (2*i-1),end="")

    print("") '''

'''n = int(input("enter the number :"))
for i in range(1,n+1):
   # print(" " * (n-i))
    print("*" * (1+i-1))
    print("") '''

'''n = int(input("enter the number :"))
for i  in range(1,11):
    print(f"{n} * {11-i} = {n*(11-i)}") '''

