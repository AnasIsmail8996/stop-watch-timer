
var minGet = document.getElementById('min');
var secGet = document.getElementById('sec');
var mlSecGet = document.getElementById('mlSec');
var switchBtn = document.getElementById('switchBtn');

var interV;
function timer(){
    let mlSec =parseInt(mlSecGet.value)
    let sec =parseInt(secGet.value)
    let min =parseInt(minGet.value)
    console.log(mlSec, secGet, minGet);

    if(mlSec === 0 && sec === 0 && min === 0){
    clearInterval(interV);
    switchBtn.disabled=false;
    return;
    }
  mlSec--;
  if(mlSec < 0){
   mlSec =99;
   sec--
  }
  if(sec < 0 && min > 0 ){
   sec =59;
   min--;
  }

mlSecGet.value =pad(mlSec);
secGet.value =pad(sec);
minGet.value =pad(min);

}

function pad(num){
return num.toString().padStart(2, '0');
}


function start(){
    interV =setInterval(timer, 10)
    switchBtn.disabled=true;
}

function stop(){
clearInterval(interV)
switchBtn.disabled=false;
}

function reset(){
clearInterval(interV);


minGet.value='00';
mlSecGet.value='00'
secGet.value='00'
switchBtn.disabled=false;


}
function timerFuc() {
  window.location.href = './index.html';
}
