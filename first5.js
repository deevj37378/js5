let userScore = 0;
let computerScore = 0;

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");
const genComputerChoice  = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

const drawGame = () => {
    console.log("the game was a draw");
    msg.innerText = "It's a draw!";
}

const playGame = (userChoice) => {
console.log("user choice is", userChoice);
const computerChoice = genComputerChoice();
console.log("computer choice is", computerChoice);  
if(userChoice === computerChoice) {
drawGame();
} else {
    let userWin = true;
    if(userChoice === "rock") {
        userWin = computerChoice === "paper" ? false : true;
    }else if(userChoice === "paper") {
        userWin = computerChoice === "rock" ? true : false;
    }else {
       userWin = computerChoice === "rock" ? false : true;
    }
showWinner(userWin);
    
}
}

const showWinner = (userWin) => {
    if(userWin) {
        console.log("You win!");
        msg.innerText = "You win!";
        userScorePara.innerText = userScore;
        userScore++;
    } else {
        console.log("Computer wins!"); 
        msg.innerText = "Computer wins!";
        computerScorePara.innerText = computerScore;
        computerScore++;
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const choiceId = choice.getAttribute("id");

        playGame(choiceId);
    })
})