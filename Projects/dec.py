def sum(x):
    def new(y):
        return x + y
    return new

f= sum(4)

print(f(4))


def myDecorator(function):
    def wrapper(*args, **Kwrgs ):
        result = function()
        return result
    return wrapper

@myDecorator
def myfunc():
    print('Hello Word')
    
    
print(myfunc())
