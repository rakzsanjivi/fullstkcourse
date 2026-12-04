class Guvi{
    constructor(name,email,adhar,type){
this.name=name
this.email=email
this.adhar=adhar
this.type=type
}}

class Display{
    add(guvi){
        let tableBody=document.getElementById("tableBody");
    let uilist=`
    <tr>
    <td>${guvi.name}</td>
    <td>${guvi.email}</td>
    <td>${guvi.adhar}</td>
    <td>${guvi.type}</td>
    </tr>`
    tableBody.innerHTML+=uilist
    }
clear(){
     let guviForm=document.getElementById('registerform')
    guviForm.reset();
}
validate(guvi){
    console.log("Validating")
    if(guvi.name.length<2||guvi.email.length<5||guvi.adhar.length<12){
            return false
        }
    else{
        return true
    }

}
show(type,displaymsg){ let message=document.getElementById("showmsg")
    message.innerHTML=`<div class="alert alert-${type}" role="alert">
    ${displaymsg}
    </div>`
    setTimeout(function(){
        message.innerHTML='';

    },3000)
}

}
let guviform=document.getElementById('registerform')
guviform.addEventListener('submit',guviSubmit)
function guviSubmit(e){
  
console.log("Form isgetting submitted!")
let name=document.getElementById('name').value
let email=document.getElementById('email').value
let adhar=document.getElementById('adhar').value
let male=document.getElementById('male')
let female=document.getElementById('female')


// console.log(name,email,adhar,male,female)
// let type
// if (male.checked){
//     type=male
// }
// else if (female.checked){
//     type=female
// }


let gender=male.checked?male.value:female.checked?female.value:'';
e.preventDefault()
let data = new Guvi(name,email,adhar,gender);
console.log(data)
// Display.validate(data);

let display = new Display();

if (display.validate(data)){
    display.add(data);
    display.clear()
    display.show('success',"Registration is sucess")
}
else{
    display.show('danger',"Registration failed")
    display.clear()
}
}

//search dunctionalit

let searchform=document.querySelector('form[role="search"]');
searchform.addEventListener('submit',function(e){
    e.preventDefault();
    let searchinput=searchform.querySelector('input[type="search"]').value.toLowerCase();
    let tablerows=document.querySelectorAll("#tableBody tr");
    tablerows.forEach(row=>{
        let rowtext=row.innerText.toLowerCase();
        if(rowtext.includes(searchinput)){
            row.style.display=''
        }
        else{
            row.style.display='none'
        }

    })


})