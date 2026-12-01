let element=document.createElement('li')
console.log(element)
let text=document.createTextNode("win")
element.appendChild(text)
element.setAttribute("type","circle")

let des = document.createElement('p')
des.id="fer"
des.className="der"
let dat = document.createTextNode("AAmbala Maama")
console.log(des)
des.appendChild(dat)

let d=document.getElementById('data')
d.replaceWith(des)
// d.removeAttribute("id")
d.setAttribute('style','color:red;')
console.log(d)