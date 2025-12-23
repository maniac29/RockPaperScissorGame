let player = prompt("Enter your name");
document.getElementById("player-name").innerText = player;
let userScore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const compChoices = document.querySelectorAll(".comp-choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        compChoices.forEach((compChoice)=>{
            compChoice.classList.add("hide");
        })
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})

const playGame = (userChoice) =>{
    const compChoice = genCompChoice();
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "stone"){
            userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = compChoice === "scissor" ? false : true;
        }else{
            userWin = compChoice === "paper" ? true : false;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}

const genCompChoice = () => {
    const options = ["stone","paper","scissor"];
    const index = Math.floor(Math.random()*3);
    compChoices.forEach((compChoice)=>{
        if(options[index] === compChoice.getAttribute("id")){
            compChoice.classList.remove("hide");
        }
    })
    return options[index];
}

const drawGame = () =>  {
    msg.innerText = "Play was drawn. Play again!"
    msg.style.backgroundColor = "#081b31"
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice.toUpperCase()} beats Computer's ${compChoice.toUpperCase()}`;
        msg.style.backgroundColor = "green";
        
    }else{
        compscore++;
        compScorePara.innerText = compscore;
        msg.innerText = `You lose. Computer's ${compChoice.toUpperCase()} beats your ${userChoice.toUpperCase()}`;
        msg.style.backgroundColor = "red";
    }
}