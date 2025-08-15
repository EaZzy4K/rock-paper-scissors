const options = ["rock", "paper", "scissors"]

function getComputerChoice() {
    const random = Math.floor(Math.random() * options.length);
    return options[random];
}

// console.log(getComputerChoice())

function getHumanChoice() {
    const option = prompt("Rock, paper or scissors?")
    const choice = option.toLowerCase()

    console.log(`You chose: ${choice}`)
    return choice
}

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = String(humanChoice).toLowerCase()



        if (humanChoice === computerChoice) {
            console.log("Draw")
        }   else if (
                humanChoice == "paper" && computerChoice == "rock" ||
                humanChoice == "scissors" && computerChoice == "paper" ||
                humanChoice == "rock" && computerChoice == "scissors"
            ) {
            console.log("You won")
            humanScore++
        }   else {
            console.log("You lost")
            computerScore++
        }
    }

    for (let i = 1; i <= 5; i++) {
        const humanChoice = getHumanChoice()
        const computerChoice = getComputerChoice()
        console.log(`Computer chose: ${computerChoice}`)

        playRound(humanChoice, computerChoice)
    }
   
    console.log("Game Over (•‿•)")
    if (humanScore > computerScore) {
        console.log("You won the game -(๑☆‿ ☆#)ᕗ")
    } else if (humanScore < computerScore) {
        console.log("Computer won the game ಥ‿ಥ")
    } else {
        console.log(String.raw`It's a tie ¯\_(ツ)_/¯`)
    }
}


playGame()
