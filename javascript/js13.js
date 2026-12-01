const btn=document.getElementById('mybtn')

btn.addEventListener('click',function(){
    console.log('btn is clicked')
    alert('GUVI')
})

const hoverdiv=document.getElementById('hoverdiv')
hoverdiv.addEventListener('mouseover',function(){
    hoverdiv.style.backgroundColor='lightgreen'
})

hoverdiv.addEventListener('mouseleave',function(){
    hoverdiv.style.backgroundColor='lightyellow'
})

hoverdiv.addEventListener('mouseout',function(){
    hoverdiv.style.backgroundColor='lightgrey'
})

const rbtn=document.getElementById('rbtn');

function handleClick(){
    alert('YOu CLicked me:')
}
rbtn.addEventListener('click',handleClick)
document.getElementById('removebtn').addEventListener('click',function(){
    rbtn.removeEventListener('click',handleClick)
    alert('click Event Removed')
})

const inputField=document.getElementById('inputfield');
const output=document.getElementById('output');

inputField.addEventListener('keydown',function(event){
    output.textContent='Key down:${event.key}';
});

inputField.addEventListener('keyup',function(event){
    output.textContent='Key up:${event.key}';

});