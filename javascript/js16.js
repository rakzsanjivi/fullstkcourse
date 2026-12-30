function greeting() {
  return new Promise(function (resolve, reject) {
    setTimeout(() => {
      error = true;
      if (!error) {
        console.log("Your promise been Resolved");
        resolve("Guvi");
      } else {
        console.log("Your Promise is Been Reject");
        reject("Error da doggu");
      }
    }, 4000);
  });
}

greeting().then(function(data){
console.log("Resolved Danks")
}).catch(function(error){
    console.log("error")
})



function fetchdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve('Data Fetched');
        },1000);
    });
}
fetchdata()
.then((data)=>{
console.log(data);
})
.catch((error)=>{
    console.error(error);
});