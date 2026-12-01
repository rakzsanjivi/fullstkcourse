// using function
const array =[1,2,3,4,5,6,7]
// array.forEach(function(element,index){
//     console.log(index,element)
// })

// using Arrow function
// array.forEach(Element => console.log(Element))
// const newarray=[]
// array.forEach((Element)=>{
//     newarray.push(Element*3)
// })

// console.log("newarray",newarray)
// console.log("array",array)

// const obj={
//     multi:12
// }
// array.forEach(function(element) {
// console.log(element*this.multi)   
// },obj);


for (let i=0; i<array.length; i++){
    if (array[i]==4){
        break;
    }
    console.log(array[i])
}