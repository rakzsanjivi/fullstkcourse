// 1.single Element Selector

let Elemnt=document.getElementById("name");
console.log(Elemnt);
console.log(Elemnt.className);
console.log(Elemnt.childNodes);

let elm2=document.getElementById("child");
console.log(elm2.childNodes);

Elemnt.innerHTML="<li>HELOOO</li>";
Elemnt.style.color="red";

let p=document.getElementById("para");
p.innerHTML="<h1>Iam a para</h1>";

let todo=document.querySelector("#todo");
console.log(todo);
todo.style.color="blue";


let em=document.getElementsByClassName("child");
console.log(em);
console.log(em[0].childNodes);
console.log(em.children);
em[0].style.color="green";

let d=document.getElementsByTagName("li");
console.log(d);

let r = document.querySelectorAll(".child");
console.log(r);
console.log(r[0].childNodes);
console.log(r.children);