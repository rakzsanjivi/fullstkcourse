// function fetch(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//                 resolve("Data Fetched")
//         },1000);
// })
// }
// async function asynfet(){
//         try{
//             const data=await fetch();
//             console.log(data);
//         }
//         catch(error){
//             console.log("error");
//         }
// }

// asynfet();

async function fetapi(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        if (!response.ok){
            throw new Error('Api is not failed')
        }
        const userdata= await response.json();
        console.log(userdata);
    }
    catch(error){
        console.log("Failed to fetchAPi",error)
    }
}
async function fetapi(userr){
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${userr}`)
        if (!response.ok){
            throw new Error('Api is not failed')
        }
        const userdata= await response.json();
        console.log(userdata);
    }
    catch(error){
        console.log("Failed to fetchAPi",error)
    }
}
// fetapi()
fetapi(23)