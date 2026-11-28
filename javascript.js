let humanScore = 0;
let computerScore = 0;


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


function playRound(humanChoice,computerChoice) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    console.log(`Human:${humanChoice}  Computer:${computerChoice}`);
    
    if (humanChoice === "rock"  && computerChoice === "paper") {
        return "You loose!paper beats rock";
    }else if (humanChoice === "scissors" && computerChoice === "rock") {
        return "You loose! rock beats scissors";
    }else if (humanChoice === "paper" && computerChoice === "scissors") {
        return "You loose! scissors beats paper";
    }else if (humanChoice === computerChoice) {
        return "It is a draw!"
    }else {
        console.log(`Human Score: ${humanScore++}`);
        return "You Win!";
        
        
    }
 }


console.log(playRound());

