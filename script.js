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
