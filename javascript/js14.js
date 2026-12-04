// console.log("OOPs")

// let employee={
//     name:"John",
//     age:20,
//     fiun:function(){
//         console.log(`the name is ${this.name} age is ${this.age}`)
//     }
// }

// console.log(employee)
// employee.fiun()

// function Employee(ename,esalary,edesig,eage){
//     this.name=ename
//     this.salary=esalary
//     this.desig=edesig
//     this.age=eage
//     this.details=function(){
//         return `the details are name is ${this.name} and age of ${this.age} working as ${this.desig} and salary ids${this.age}.`
//     }
//     console.log('Oject is created')
// }
// let e1=new Employee("Ram",789,"dev",23)
// let e2=new Employee("Remi",7289,"de4v",24)

// console.log(e1.details())
// console.log(e2.details())





function emploe(name,age){
    this.name=name
    this.age=age

}
emploe.prototype.getName=function(){
    return this.name
}
emploe.prototype.setName=function(name){
    this.name=name
}
emploe.prototype.getAge=function(){
    return this.age
}
emploe.prototype.setAge=function(age){
    this.age=age
}
console.log(emploe)
let emp1 = new emploe()



emp1.setAge(23)
emp1.setName("Ram")

console.log(emp1)
console.log(emp1.getName())
console.log(emp1.getAge())