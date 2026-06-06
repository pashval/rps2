function getComputerChoice() {
  let number = Math.floor(Math.random() * 3);
  if (number === 0) {
    return "rock";
  }
  if (number === 1) {
    return "paper";
  }
  if (number === 2) {
    return "scissors";
  } else {
    return "error";
  }
}

function getHumanChoice() {
  let choise = prompt("What's your move?").toLowerCase();

  if (choise === "rock") {
    return "rock";
  }
  if (choise === "paper") {
    return "paper";
  }
  if (choise === "scissors") {
    return "scissors";
  } else {
    return "error";
  }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return console.log("It's a tie");
  }
  if (humanChoice == "rock" && computerChoice == "paper") {
    computerScore += 1;
    return console.log("You lose! Paper beats Rock");
  }
  if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore += 1;
    return console.log("You win! Paper beats Rock");
  }
  if (humanChoice == "paper" && computerChoice == "scissors") {
    computerScore += 1;
    return console.log("You lose! Scissors beats Paper");
  }
  if (humanChoice == "scissors" && computerChoice == "paper") {
    humanScore += 1;
    return console.log("You win! Scissors beats Paper");
  }
  if (humanChoice == "scissors" && computerChoice == "rock") {
    computerScore += 1;
    return console.log("You lose! Rock beats Scissors");
  }
  if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore += 1;
    return console.log("You win! Rock beats Scissors");
  }
}

function playgame() {
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);
}

function results() {
  for (let i = 0; i < 5; i++) {
    playgame();
  }
  if (computerScore > humanScore) {
    console.log("FINAL. YOU LOSE");
  }
  if (humanScore > computerScore) {
    console.log("FINAL. YOU win");
  } else {
    console.log("FINAL TIE");
  }
}

results();
