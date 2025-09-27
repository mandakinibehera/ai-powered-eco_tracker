class employee:
    
    age = 30        
    salary = 50000 #class attribute


john = employee()
john.name = "John" #name is object/instant attribute
print(john.name,john.age)


mark = employee()
mark.name = "Mark"
print(mark.name,mark.age)