// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + "this is done by safwan";

// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for(div of divs){
//     div.innerText =`tring to learn js ${idx}`
//     idx++
// }

// let ids = document.getElementById('hjs');
// ids.innerText = 'this is for practice only';
// ids.style.color = 'red'

// var pps = document.getElementsByClassName('.box');
//   pps.style.color = 'blue'

let pp = document.getElementById('title')
pp.style.color = 'red'

let pp1 = document.getElementsByTagName('p');
for(let i = 0; i < pp1.length;pp1++){
  pp1[0].style.color = "blue"
}

// let lis = document.getElementsByClassName("list");
// for(let i = 0 ; i < lis.length; i++){
//   lis[1].style.color = "pink"
// }
let lis = document.getElementsByClassName("list");

for (let i = 0; i < lis.length; i++) {
  lis[0].style.color = "purple";   // har ek element pink ho jayega
}
// 09-05-2026//
// practice-set//

// let j = 5;
// for("j = 5"; j <= 20; j++){
//   console.log("for-loop")
// }

// while(j <= 20){
//   console.log("while-loop")
//   j++
// // }

// // do{
// //   console.log("do-while-loop")
//         j++
// }while(j<=20)

let j = "tim"
let j1 = "sim"
var p = `${j} is a friend of ${j1}`
console.log(p);



