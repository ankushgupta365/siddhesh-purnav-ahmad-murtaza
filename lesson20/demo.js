function goToWashroom(){
    console.log("Hi mam good morning, can I go to washroom please")
    console.log("Please mam, please let me go. I will comeback on time")
}

goToWashroom()
goToWashroom()
goToWashroom()
goToWashroom()
goToWashroom()
goToWashroom()
goToWashroom()

function sum(a,b,c){
    var result = a + b + c
    console.log(result)
}

console.log("referencing the local variable of function it will result in an error and your code will stop working here and it will not go further ", result)

sum(4, 6, 10)
sum(2, 1, 0)


function multiply(a,b,c,d){
    var siddhesh = a * b * c * d
    return siddhesh
}

var k = multiply(2.56745564, 4, 6, 8)
console.log(k)