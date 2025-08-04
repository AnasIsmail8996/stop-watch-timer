var minGet= document.getElementById('min');
var secGet= document.getElementById('sec');
var mlSecGet= document.getElementById('mlSec');
var switchBtn= document.getElementById('switchBtn');



var mlSec=0;
var sec=0;
var min=0;


var interV;
function timer(){
mlSec++
mlSecGet.innerHTML=mlSec;

if(mlSec === 100){
 mlSec=0;
 sec++
 secGet.innerHTML=sec;
}
if(sec >59){
    sec=0;
  min++
  minGet.innerHTML=min;
}
}



function start(){
interV=setInterval(timer,10);
switchBtn.disabled=true
}


function  stop(){
    clearInterval(interV);
    switchBtn.disabled=false;
}

function reset(){
    min=0;
    mlSec=0;
    sec=0;
    
    minGet.innerHTML=0;
    secGet.innerHTML=0;
    mlSecGet.innerHTML=0;
    switchBtn.disabled=false;
    clearInterval(interV)
    
}

function timerFuc(){
    window.location.href='./timer.html'
}












// var mlSec=0;
// var sec= 0;
// var min=0;


// function timer(){
// mlSec++
// mlSecGet.innerHTML= mlSec;

// if(mlSec ===100){
//   mlSec =0;
//   sec++
//   secGet.innerHTML=sec;
// }

// if(sec > 59){
//  sec=0;
//  min++;
//  minGet.innerHTML=min;

// }
// }


// var interV;
// function start(){
//  interV= setInterval(timer, 10)
//     console.log(interV);
//     switchBtn.disabled=true
    
    
    
// }
// function stop(){
//     clearInterval(interV)
//     switchBtn.disabled=false;
// }



// function reset(){
//     clearInterval(interV);
    
//     min=0;
//     sec=0;
//     mlSec=0;
    
    
    
//     minGet.innerHTML =0;
//     secGet.innerHTML=0;
//     mlSecGet.innerHTML=0;
//     switchBtn.disabled=false;
// }

