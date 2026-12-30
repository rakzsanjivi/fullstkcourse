// setTimeout(()=>{
//     for(let i=0;i<10;i++){
//         console.log(i)
//     }
// },4000)

// function greet(){
// console.log("Raghava")
// }
// function sum(a,f){
//     console.log(a+f)
// }

// greet()
// sum(2,3)


// function Table(num,callback){
//     setTimeout(()=>{
//         for(let i=1;i<=10;i++){
//             document.write(`\n${num} X ${i} = ${num*i}\n`)
//         }
//         callback("Guvi")
//         },4000)
//     }
// Table(10,greet)


// function greet(name){
//     setTimeout(()=>{
//     console.log("Hi",name)
//     },4000)
// }




// function fetchdat(callback){
//     setTimeout(()=>{
//         callback("data is fetched .........")
//     },4000)
// }
// fetchdat((data)=>{
// console.log(data)
// }
// )

const fruits=[{
    name:"apple",
    price:54
},
{
    name:"pineapple",
    price:90
}]

function addfruits(fruit,callback){
    setTimeout(()=>{
    fruits.push(fruit);
    console.log("Fruits added")
    callback()
    console.log('Done')
},1000)
}

function getfruits(){
    setTimeout(()=>{
        let str='';
        fruits.forEach(function(fruit){
            str+=`<li> ${fruit.name} </li>`
        });
        document.getElementById("fruits").innerHTML=str;
    },5000)
}

let newfruit={
    name:"sadie",
    price:30
}
addfruits(newfruit,getfruits)