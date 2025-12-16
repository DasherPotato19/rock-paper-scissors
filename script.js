function capitalizar(string) {
    return string[0].toUpperCase() + string.slice(1);
}

function getComputerChoice() {
    const NUMBER = Math.random();
    if (NUMBER < 1/3) {
        return "rock";
    } else if (NUMBER > 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
   return prompt("Choose 'rock', 'paper' or 'scissors':");
}

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    let tie = humanChoice === computerChoice;
    let win = (humanChoice === "rock" && computerChoice === "scissors")
    || (humanChoice === "paper" && computerChoice === "rock")
    || (humanChoice === "scissors" && computerChoice === "paper");
    let loss = (humanChoice === "paper" && computerChoice === "scissors")
    || (humanChoice === "scissors" && computerChoice === "rock")
    || (humanChoice === "rock" && computerChoice === "paper");

    if (win) {
        alert(`You win! ${capitalizar(humanChoice)} beats ${computerChoice}.`);
        humanScore++;
    } else if (loss) {
        alert(`You lose! ${capitalizar(computerChoice)} beats ${humanChoice}.`);
        computerScore++;
    } else {
        alert("It's a tie!");
    }
}

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

const resultsDiv = document.querySelector("#results");