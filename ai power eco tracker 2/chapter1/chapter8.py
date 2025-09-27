#function defination

'''def avg():
    a=int(input("Enter first number: "))
    b=int(input("Enter second number: "))
    c=int(input("Enter third number: "))

    average = (a+b+c)/3
    print("The average of three numbers is: ")

    avg() 
    avg() '''

def goodday():
    print("Good day!")

    goodday()

#fun with arguments

'''def goodday(name,ending):
    print("good day! " + name)
    print("ending")

goodday("seema","bye") '''

'''def goodday(name,ending = "thank you"):
    print("good day! " + name)
    print("ending")

goodday("seema","bye") '''


'''def factorial(n):
    if(n==0 or n==1):
        return 1
    return n* factorial(n-1)
n = int(input("Enter a number: "))
print(f"the factorial of number is {factorial(n)}") '''

'''def sum(n):
    return n + (n-1)
n = int(input("Enter a number: "))
print(sum(n)) '''  


'''def pattern(n):
    i = 0
    return "*" * (n - i) 
    return" " * (n-j)
    i += 1
n = int(input("Enter a number: "))
print(pattern(n)) '''


'''def mutiply(n):
    for i in range (1, 11 ):
        print(f"{n} x {i} = {n*i}")
n = int(input("Enter a number: "))     
print(mutiply(n)) '''


