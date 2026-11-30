


function getComputerChoice() {
    let returnValue = Math.floor(Math.random() * 3);
    switch (returnValue) {
        case 0:
            return "rock"
            break;
        case 1:
            return "paper"
            break;
        case 2:
            return "scissors"
            break;
    }
};


function getHumanChoice() {
    let inputMessage = prompt("Type rock, paper or scissors ");
    return inputMessage.toLowerCase();
    
};

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function playGame() {
    
    function playRound(humanChoice,computerChoice) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    
    if (humanChoice === "rock"  && computerChoice === "paper") {
        computerScore++;
        return "You loose! paper beats rock";  
    }else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You loose! rock beats scissors";
    }else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You loose! scissors beats paper";
    }else if (humanChoice === "paper"  && computerChoice === "rock") {
        humanScore++;
        return "You win! Paper beats rock";
    }else if (humanChoice === "scissors"  && computerChoice === "paper") {
        humanScore++
        return "You win! scissors beats paper";
    }else if (humanChoice === "rock"  && computerChoice === "scissors") {
        humanScore++
        return "You win! rock beats scissors"     
    }else {
        return "It is draw";
    }
 }
    


    let roundResult = playRound();
    console.log(roundResult);
    roundsPlayed++;

    if (roundsPlayed === 5) {
        console.log("GAME END");
        if (humanScore > computerScore) {
            console.log("Congratulations! You win the game");    
        }else if (computerScore > humanScore) {
            console.log("Sorry! You lose the game");
        }else {
            console.log("The game was a tie");  
        }
    }
       
}



playGame();
playGame();
playGame();
playGame();
playGame();

 