#conditional operators

'''a = int(input ("enter the age:"))

if(a>=18):
    print("eligible to vote")
elif(a>0):
    print("you are entering an invalid number")  

elif(a==0):
    print("you are entering an invalid number")    
    
else:    
    print("not eligible to vote")   

print("end of program")'''



'''a = int(input("enter the age: "))

if(a>=18 ):
    print("yes")
else:
    print("no") '''   


#multiple ifelse
'''a = int(input ("enter the age:"))

if(2%2==0):
    print("even")
#end 1st if statement    
if(a>=18):
    print("eligible to vote")
elif(a>0):
    print("you are entering an invalid number")  

elif(a==0):
    print("you are entering an invalid number")    
    
else:    
    print("not eligible to vote")   
#end of 2nd if statement
print("end of program") '''

#practice set


'''a1 = int(input("enter the number1: "))
a2 = int(input("enter the number2: "))
a3 = int(input("enter the number3: "))
a4 = int(input("enter the number4: "))

if(a1>a2 and a1>a3 and a1>a4):
    print("a1 is the greatest")
elif(a2>a1 and a2>a3 and a2>a4):
    print("a2 is the greatest")
elif(a3>a1 and a3>a2 and a3>a4):
    print("a3 is the greatest")
elif(a4>a1 and a4>a2 and a4>a3):
    print("a4 is the greatest")    '''

'''maths = int(input("enter the marks of maths: "))        
eng = int(input("enter the marks of english: "))
sci = int(input("enter the marks of science: "))

percentage =(100*(maths +eng + sci))/300

if(percentage>=40):
    print("pass",percentage)
else:
    print("fail",percentage)      '''



# problem 5

'''username  = input("enter username: ")

if(len(username) < 10):
    print("name conatin less than 10 characters")
else:
    print("all is well")   '''


#problem 6

'''l  = ["harry", "marry", "carry"]

name = input("enter the name: ")

if(name in l):
    print("name is in the list")
else:
    print("name is not in the list")  '''

#problem 7

'''marks = int(input("enter the marks: "))

if(marks>=90 and marks<=100):
    print("ex")
elif(marks>=80 and marks<90):
    print("a")
elif(marks>=70 and marks<80):
    print("b")
elif(marks>=60 and marks<70):
    print("c")
elif(marks>=50 and marks<60):
    print("d")
elif(marks<50 and marks>=0):
    print("f")    '''


#problem 8

'''post = input("enter post:")

if("harry" in post.lower()):
    print("harry is in post")
else:
    print("harry is not in post")   '''
    

    