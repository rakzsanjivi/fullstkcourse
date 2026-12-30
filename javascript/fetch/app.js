let textBtn=document.getElementById('textBtn')
let textCard=document.getElementById('textCard')
let jsonBtn=document.getElementById('jsonBtn')
let jsonCard=document.getElementById('jsonCard')
let apiBtn=document.getElementById('apiBtn')
let apiCard=document.getElementById('apiCard')

textBtn.addEventListener('click',()=>{
    let url='./data/data.txt'
    fetch(url).then(data=>{
        if(data.ok){
           return data.text()
        }
        else{
            throw new Erorr('failed')
        }
    }).then((text)=>{
        let data=text
        textCard.innerHTML=data;
    })
})

jsonBtn.addEventListener('click',()=>{

let url='./data/data.json';
fetch(url).then(data=>{
    if(data.ok){
        return data.text()
    }
    else{
        throw new Erorr('failed')
    }
}).then((text)=>{
    let data=text
    jsonCard.innerHTML=data;
})
})


apiBtn.addEventListener('click',()=>{

 let url = 'https://api.github.com/';
fetch(url).then(data=>{
    if(data.ok){
        return data.text()
    }
    else{
        throw new Erorr('failed')
    }
}).then((text)=>{
    let data=text
    apiCard.innerHTML=data;
})
})

