let humanScore = 0;
let computerScore = 0;

const buttonContainer = document.querySelector("#button-container");
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

const pointsDiv = document.querySelector("#points");
const humanScoreLabel = document.querySelector("#human-score");
const computerScoreLabel = document.querySelector("#computer-score");
const humanScoreSpan = document.querySelector("#human-score-span");
const computerScoreSpan = document.querySelector("#computer-score-span");

const resultsDiv = document.querySelector("#results");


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

function displayScore() {
    pointsDiv.textContent = "";
    
    humanScoreLabel.textContent = "Your points: ";
    computerScoreLabel.textContent = "Computer's points: ";
    humanScoreSpan.textContent = `${humanScore}`;
    computerScoreSpan.textContent = `${computerScore}`;
    
    humanScoreLabel.appendChild(humanScoreSpan);
    pointsDiv.appendChild(humanScoreLabel);
    computerScoreLabel.appendChild(computerScoreSpan);
    pointsDiv.appendChild(computerScoreLabel);
}

function checkScore() {
    function humanWon() {
        humanScoreLabel.style.backgroundColor = "yellow";
        humanScoreLabel.style.width = "95px";
        
        const winMessage = document.createElement("p");

        winMessage.textContent = "You reached 5 points. Congratulations, you won!!";

        winMessage.style.fontWeight = "bold";
        winMessage.style.fontSize = "30px";
        winMessage.style.color = "white";
        winMessage.style.backgroundColor = "green";
        winMessage.style.width = "650px";

        buttonContainer.appendChild(winMessage);
    }

    function computerWon() {
        computerScoreLabel.style.backgroundColor = "yellow";
        computerScoreLabel.style.width = "138px";

        const lossMessage = document.createElement("p");

        lossMessage.textContent = "The computer reached 5 points. Maybe next time!!";

        lossMessage.style.fontWeight = "bold";
        lossMessage.style.fontSize = "30px";
        lossMessage.style.color = "white";
        lossMessage.style.backgroundColor = "red";
        lossMessage.style.width = "650px";

        buttonContainer.appendChild(lossMessage);
    }

    function disableButtons() {
        buttonContainer.removeChild(rockButton);
        buttonContainer.removeChild(paperButton);
        buttonContainer.removeChild(scissorsButton);
    }

    if (humanScore === 5) {
        humanWon();
        disableButtons();
    } else if (computerScore === 5) {
        computerWon();
        disableButtons();
    }
}

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    let win = (humanChoice === "rock" && computerChoice === "scissors")
    || (humanChoice === "paper" && computerChoice === "rock")
    || (humanChoice === "scissors" && computerChoice === "paper");
    let loss = (humanChoice === "paper" && computerChoice === "scissors")
    || (humanChoice === "scissors" && computerChoice === "rock")
    || (humanChoice === "rock" && computerChoice === "paper");

    // Creates an element to display the results
    let textDisplay = document.createElement("p");

    textDisplay.style.fontWeight = "bold";
    textDisplay.style.width = "215px";
    textDisplay.style.color = "white";


    if (win) {
        textDisplay.textContent = `You win! ${capitalizar(humanChoice)} beats ${computerChoice}.`;
        humanScore++;

        textDisplay.style.backgroundColor = "green";
    } else if (loss) {
        textDisplay.textContent = `You lose! ${capitalizar(computerChoice)} beats ${humanChoice}.`;
        computerScore++;

        textDisplay.style.backgroundColor = "red";
    } else {
        textDisplay.textContent = "It's a tie!";

        textDisplay.style.backgroundColor = "gray";
    }

    resultsDiv.appendChild(textDisplay);

    displayScore();
    checkScore();
}

rockButton.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});

paperButton.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});

scissorsButton.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});