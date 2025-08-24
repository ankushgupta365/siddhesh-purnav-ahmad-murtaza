class Animal{
    constructor(age, size, IQ){
        this.age = age
        this.size = size
        this.IQ = IQ
    }

}

class Lion extends Animal{
    constructor(age, size, IQ, name, color, teeths, habitat){
        super(age, size, IQ)
        this.name = name
        this.color = color
        this.teeths = teeths
        this.habitat = habitat
    }

    sound(){
        console.log("I roars")
        console.log("hahhahahahahhaaaaaaaa")
    }

    static eats(){
        console.log("I eat everything? ")
        console.log("elephant, cocodile, deer, zebra, girrafe everything, haaaaaaaaaaa")
    }
}

var a1 = new Animal(8, 'verry big', 'high')
var a2 = new Animal(50, 'small', 'medium')
var a3 = new Animal(14, 'medium', 'high')

var ob1 = new Lion(25, 'Big', 'high', 'Lion mongly', 'golden' , 24, 'Forest')

console.log(a1.IQ)
console.log(a2.size)
console.log(a3.age)
console.log(typeof(a2))
console.log(a3.teeths)
console.log(ob1.age)
console.log(ob1.habitat)
ob1.sound()
Lion.eats()

