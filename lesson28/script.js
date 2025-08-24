var a = '76'
console.log(typeof(a))

a = Number(a)

console.log(typeof(a))

console.log(typeof(NaN))

var b = [6, 8, 9, 20]

console.log(typeof(b))

try{
   //error code 
   console.log("rafay rafay balleh balleh")
}catch(err){
    console.log("handling the error")
    console.log(err)
}


console.log("very important code")
console.log("so much importand code, please run me please. I beg you")

function sleep(a, b, c,d){
    console.log("putting sleep by black magic "+ a)
    console.log('Putting  to sleep by black magic '+ b)
    console.log("Putting  to sleep by Pink magic "+ c)
    console.log("Putting  to sleep by blue magic "+ d)
}

sleep('purnav', 'siddhesh', 'rafay', 'murtuza')

var sleep1 = a => console.log("putting sleep by black magic through sleep to  "+ a)

sleep1('ankush')



