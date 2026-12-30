let guessNumber=document.getElementById("guessInput");
let btnGuess=document.getElementById("guessButton");
let btnRestart=document.getElementById("restartButton");
let msg=document.getElementById("message");
let attempt=document.getElementById("attempts");

let randomNumber=Math.floor(Math.random()*100)+1;

let attemptCount=0;
let gameOver=false;
btnGuess.addEventListener("click",function(){
    if(gameOver){
        return;
    }
    if(guessNumber.value===""){
        msg.textContent = "Please enter a number!";
        return;
    }
    let userGuess=Number(guessNumber.value);
    if(userGuess<1 || userGuess>100){
         msg.textContent = "Please insert a number between 1 and 100!";
         return;

    }
    attemptCount++;
    attempt.textContent=attemptCount;
    if(userGuess<randomNumber){
        msg.textContent="Too low! you have only "+(7-attemptCount)+" chances left!";
    }
    else if(userGuess>randomNumber){
        msg.textContent="Too High! you have only "+(7-attemptCount)+" chances left!";
    }
    else{
        msg.textContent="Congratulations! You won!"
        gameOver=true;
    }
    if(attemptCount===7 && userGuess!== randomNumber){
        gameOver=true;
        msg.textContent="Game Over! The correct number was "+randomNumber;
    }
});
btnRestart.addEventListener("click",function () {
    attemptCount=0;
    msg.textContent="";
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempt.textContent=0;
    gameOver=false;
    guessNumber.value="";
});
