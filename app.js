let computerScore = document.querySelector('#machine-score');
let yourScore = document.querySelector('#your-score');

let choices = document.querySelectorAll('.image');
let gameResut= document.querySelector('.game-message');
let value = document.querySelector('.choice');
let resetBtn = document.querySelector('#reset');

let computer = 0;
let you = 0;

const resetGame = () => {
    computerScore.innerText = 0;
    yourScore.innerText = 0;
    computer = 0;
    you = 0;
    gameResut.classList.add('hide');
    value.classList.add('hide');
    document.querySelector('.reset-btn').classList.add('hide');
}

const userWins = () => {
    gameResut.innerText = "Wow, You won!";
    yourScore.innerText = ++you;
    gameResut.style.backgroundColor = "green";
}

const computerWins = () => {
    gameResut.innerText = "Oops , You lost!"
    computerScore.innerText = ++computer;
    gameResut.style.backgroundColor = "red";
}

const playGame = (userChoice) => {
    let options = ["rock", "paper", "scissors"];
    let i = Math.floor(Math.random() * 3);
    let computerChoice = options[i];
    gameResut.classList.remove('hide');
    value.classList.remove('hide');
    document.querySelector('.reset-btn').classList.remove('hide');
    value.innerText = `You - ${userChoice}\nComputer - ${computerChoice}`;

    if (userChoice === computerChoice) {
        gameResut.innerText = "That's a tie. Play again!";
        gameResut.style.backgroundColor = "yellow";
    }
    else if (userChoice === "rock") {
        computerChoice === "paper" ? computerWins() : userWins();
    }
    else if (userChoice === "paper") {
        computerChoice === "rock" ? userWins() : computerWins();
    }
    else if (userChoice === "scissors") {
        computerChoice === "rock" ? computerWins() : userWins();
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})

resetBtn.addEventListener("click", resetGame);