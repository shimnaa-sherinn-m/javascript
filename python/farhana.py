# set1={1,2,3,4}
# frznset=frozenset(set1)
# print(frznset)
# print(type(frznset))
# #nested list
# a=[1,2,[3,4]]
# print(a[2])
# print(a[2][0])
# x=(6,7,8,(9,10))
# print(x[3][0])
# print(x[3])
# #nestedset
# p={1,2,frozenset({3,4})}
# print()

# dict1={"a":{"name":"benchamin","age":21},
#        "b":{"name":"natasha","age":20}}
# print(dict1)
# print(dict1["a"]["name"])
# print(dict1["b"]["age"])



name=input("enter a name")
if name==("red"):
    print("STOP")
elif name==("yellow"):
    print("ready to go")
elif name==("green"):
    print("go")
else:
    print("no")
    