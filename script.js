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


function playGame() {

    let humanScore = 0;
    let computerScore = 0;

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

    for(let i=0; i < 5; i++) {
        let userInput = getHumanChoice();
        let computerInput = getComputerChoice();

        playRound(userInput, computerInput);
    }

    if (humanScore > computerScore) {
        alert("Game finished. YOU WON!");
    } else if (humanScore < computerScore) {
        alert("Game finished. YOU LOSE!");
    } else {
        alert("Game finished. IT'S A TIE!");
    }
}

playGame();
