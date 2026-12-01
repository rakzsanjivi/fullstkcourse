// function declaration 
// function expression
// Arrow Function
// Anonymous Function
// Immediately invoked Function 

// function greet(name){
//     console.log("Heleo",name)
// }
// greet("Rakz")

// function greet(name){
//     console.log("Heleo",name)
//     console.log("You on your way dont stop")
//     return 7777
// }
// let data=greet("Rakz")
// console.log(data)

// const freet=(name)=>`hello my friend ${name}`;
// console.log(freet("Rakz"))

setTimeout(function(){
    console.log("Iam noone");

},3000)

function greet(name='Rakz')


function outerFunction(outerVariable) { 
return function innerFunction(innerVariable) {
console. log("Outer Variable: " + outerVariable);
console.log("Inner Variable: " + innerVariable);
}}
const newFunction = outerFunction("outside");
newFunction("inside");