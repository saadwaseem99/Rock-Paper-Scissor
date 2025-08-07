let choices = document.querySelectorAll(".choice");
let comScore = 0;
let userScore = 0;
let scoreOfUser = document.querySelector("#user-score-num");
let scoreOfCom = document.querySelector("#comp-score-num");
let gameResult = document.querySelector("#game-result");
let resetGame = document.querySelector("#reset-game");


const genNum = ()=>{
    const options=["rock", "paper", "scissor"];
    
    return options[Math.floor(Math.random() * 3)]; 
}

const resetBtn = () =>{
    userScore=0;
    comScore=0;
    scoreOfUser.innerText = userScore;
    scoreOfCom.innerText= comScore;
     gameResult.innerText = "Play Game";
     gameResult.style.backgroundColor="";

}
resetGame.addEventListener(("click"), ()=>{
    resetBtn();
})
const drawGame = (comChoice)=>{
        
        gameResult.innerText = `Computer Chosed ${comChoice}, Game Draw! Try Again`;
        gameResult.style.backgroundColor="";
        
}
const showWinner = (userWin , comChoice) =>{
    if (userWin){
        userScore++;
         scoreOfUser.innerText = userScore;
         gameResult.innerText = ` Computer Chosed ${comChoice},  You win the Game`;
         gameResult.style.backgroundColor="Green";

    }
    else{
        comScore++;
         scoreOfCom.innerText= comScore;
         gameResult.innerText = `Computer Chosed ${comChoice}, Computer win the Game`;
         gameResult.style.backgroundColor="red";
        }
}

const playGame = (userChoice)=>{
    let comChoice = genNum();
    
     if (userChoice === comChoice){
     drawGame(comChoice);
    }
    else {
        let userWin = true;
        if(userChoice == "rock"){
            userWin = comChoice=== "paper" ? false : true;
        }
        else if(userChoice == "paper"){
            userWin = comChoice=== "scissor" ? false : true;
        }
        else {
            userWin = comChoice=== "paper" ? true  : false;
        }
         showWinner(userWin, comChoice);
    }
   

}

choices.forEach((choice)=>{
choice.addEventListener("click", ()=>{
    const userChoice =choice.getAttribute("id");

    playGame(userChoice);
})

})
