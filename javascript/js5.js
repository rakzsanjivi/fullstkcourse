let str = "     Hi Iam Raghava Who is waiting to becaome a Billionare!!!!!!      "
console.log(str.charAt(3));
console.log(str.charCodeAt(6));

let demo = str.concat("Fucking Millionaire");
console.log(demo);

console.log(str.includes("Raghava"));
console.log(str.indexOf('Raghava'));
console.log(str.lastIndexOf('a'));
console.log(str.slice(3,10));   

let substrr =str.substr(5,11);
console.log(substrr);

console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.trimStart());
console.log(str.trim());
console.log(str.trimEnd());

console.log(demo.replace('Fucking','Freaking'));
let str1;
str1=str.split(' ');
console.log(str1);


