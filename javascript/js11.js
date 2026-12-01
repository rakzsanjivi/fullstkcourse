console.log("My friendsd")
// let con =document.querySelector(".first")
// console.log(con)

let com =document.querySelector('.container')
let node=com.childNodes;
console.log(node)
node=com.childNodes[5]
console.log(node)
node=com.childNodes[2]
console.log(node)

NodeTypa=com.childNodes[4].nodeType
console.log(NodeTypa)

let chilele=com.children
console.log(chilele)

let first=com.firstElementChild;
console.log(first)
let second=com.firstElementChild.nextElementSibling;
console.log(second)
let third=com.firstElementChild.nextElementSibling.nextElementSibling;
console.log(third)

let lt=com.lastElementChild.previousElementSibling;
console.log(lt)

let randome=com.firstElementChild.nextElementSibling.nextElementSibling.previousElementSibling;
console.log(randome)