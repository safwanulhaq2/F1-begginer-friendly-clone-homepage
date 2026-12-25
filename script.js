// 
let boxs = document.querySelectorAll('button')
let turn = true

boxs.forEach(function(box){
    box.addEventListener('click',function(){
        box.classList.toggle('active')
        if(turn){
            box.style.color = 'red';
            box.style.backgroundColor = 'black'
            box.style.boxShadow = '10px white'
            turn = false
        }else{
                        box.style.color = '#edf2f4';
                         box.style.boxShadow = '10px white'
            box.style.backgroundColor = '#005f73'
            turn = true
        }
    })
})

let navs = document.querySelectorAll('a')
let turnn = true;


navs.forEach(function(nav){
    nav.addEventListener('click',function(){
        if(turn){
            nav.style.color = 'gold';
            turnn = false
        }else{
        nav.style.color = 'royalblue';
            turnn = true
        }
    })
})

