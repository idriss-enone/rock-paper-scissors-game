const options = ["Rock", "Paper", "Scissors"];

function getRandomComputerResult() {
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

function hasPlayerWonTheRound(playerChoice,computerChoice){
    return (
        playerChoice==="Rock" && computerChoice === "Scissors" ||
        playerChoice==="Scissors" && computerChoice === "Paper" ||
        playerChoice==="Paper" && computerChoice === "Rock" 
    )

}

let playerScore = 0;
let computerScore = 0;

function getRoundResults(playerChoice,computerChoice) {
  //const computerResult = getRandomComputerResult();
  if (hasPlayerWonTheRound(playerChoice, computerChoice)) {
    playerScore++;
    return `Player wins! ${playerChoice} beats ${computerChoice}`;
  } else if (computerChoice === playerChoice) {
    return `It's a tie! Both chose ${playerChoice}`;
  } else {
    computerScore++;
    return `Computer wins! ${computerChoice} beats ${playerChoice}`;
  }
}

const playerScoreSpanElement = document.getElementById("player-score");
const computerScoreSpanElement = document.getElementById("computer-score");
const roundResultsMsg = document.getElementById("results-msg");

const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");

const winnerMsgElement = document.getElementById("winner-msg");
const optionsContainer = document.querySelector(".options-container");
const resetGameBtn = document.getElementById("reset-game-btn");

function showResults(userOption) {
  
  const computerResult = getRandomComputerResult();
  roundResultsMsg.innerText = getRoundResults(userOption,computerResult);
  computerScoreSpanElement.innerText = computerScore;
  playerScoreSpanElement.innerText = playerScore;

  playerChoice.innerHTML = `<img src="assets/${userOption}.png" alt="Player chose ${userOption}">`
  computerChoice.innerHTML = `<img src="assets/${computerResult}.png" alt="Computer chose ${computerResult}">`  
  
  const WINNING_SCORE = 3;
  if(
    playerScore === WINNING_SCORE || 
    computerScore === WINNING_SCORE
  ){
    winnerMsgElement.innerHTML = `${playerScore === WINNING_SCORE ? "Player" : "Computer"} has won the game!`; 

     resetGameBtn.style.display = "block";
     optionsContainer.style.display = "none";
  }

}

function resetGame(){
  playerScore = 0;
  computerScore = 0;
  computerScoreSpanElement.innerText = computerScore;
  playerScoreSpanElement.innerText = playerScore;
  resetGameBtn.style.display = "none";
  optionsContainer.style.display = "block";

  playerChoice.innerHTML = "";
  computerChoice.innerHTML = "";

  roundResultsMsg.innerText = "";
  winnerMsgElement.innerHTML = "";
}

const rockBtn = document.getElementById("rock-btn");
const paperBtn = document.getElementById("paper-btn");
const scissorsBtn = document.getElementById("scissors-btn");

rockBtn.addEventListener("click", () => showResults("Rock"));
paperBtn.addEventListener("click", () => showResults("Paper"));
scissorsBtn.addEventListener("click", () => showResults("Scissors"));   
resetGameBtn.addEventListener("click", resetGame);