var a = [4, 9, 2, 20, 7, 5, 3, 0, -20, 80, 72]

a.sort(function (a, b) { return a - b })

a.sort((a, b) => a - b)

console.log(a)

a.sort((a, b) => b - a)

console.log(a)

console.log(a.map(e => e * 10))

console.log(a.map(function (e) { return e * 10 }))

console.log(a)

function haha() {
    var x = 20
    var y = 40
    var z = 60
    var a = eval("x + y")
    var b = eval("y + z + x")
    var c = eval("2 * 4 * 6 + x")
    console.log(a)
    console.log(b)
    console.log(c)
}
haha()