let randomNumber = parseInt(Math.random() *100 + 1) ;

 const submit =document.querySelector('#subt');
 const userInput = document.querySelector('#guessField');
 const guessSlot = document.querySelector('.guesses');
 const remaining = document.querySelector('.lastResult');
 const lowOrHi = document.querySelector('.lowOrHi');
 const startOver = document.querySelector('.resultParas');

 const p =document.createElement('p');


 let prevGuess = [];
 let numGuess = 1;

 let playGame = true;

 if(playGame){
    submit.addEventListener('click',(ev)=>{
    ev.preventDefault();
   const guess=  parseInt(userInput.value);
   console.log(guess);
   validateGuess(guess);
    })
 }

 function validateGuess(guess){
    if(isNaN(guess)){
        alert('Pleas enter a valid number');
    } else  if(guess < 1){
        alert('Pleas enter a number more than 1');
    } else  if(guess > 100){
        alert('Pleas enter a number less than 100');
    } else{
        prevGuess.push(guess);
        if(numGuess === 11){
            diplayGuess(guess);
            displayMessage(`Game Over , Random number was ${randomNumber}`);
            endGame();
        }else{
            diplayGuess(guess);
            checkGuess(guess);
        }
    }
 }

 function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage(`You guesses it right`);
        endGame();

    } else if(guess < randomNumber){
      displayMessage(`Number is Too low`)
    }else if(guess > randomNumber){
      displayMessage(`Number is Too High`)
    }
 }

 function diplayGuess(guess){
    userInput.value='';
    guessSlot.innerHTML += `${guess} ,`;
    numGuess++;
    remaining.innerHTML = `${12-numGuess}`;
 }

function displayMessage(message){
    lowOrHi.innerHTML = `<h2>${message}</h2>`
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled','');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
 }

function newGame(){
    const newGameButtton = document.querySelector('#newGame');
    newGameButtton.addEventListener('click',(ev)=>{
     randomNumber = parseInt(Math.random() *100 + 1) ;
     prevGuess=[];
     numGuess =1;
     guessSlot.innerHTML ='';
     remaining.innerHTML = `${12-numGuess}`;
     userInput.removeAttribute('disabled');
     startOver.removeChild(p);
    

     playGame = true;

    })
}




 
 