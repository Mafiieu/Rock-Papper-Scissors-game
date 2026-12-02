



let container = document.querySelector('.container')
let scissors = document.createElement('button')
let rock = document.createElement('button')
let paper = document.createElement('button')
scissors.textContent = 'scissors'
rock.textContent = 'rock'
paper.textContent = 'paper'
container.appendChild(scissors)
container.appendChild(rock)
container.appendChild(paper)
scissors.addEventListener('click', () => playRound('scissors'))
rock.addEventListener('click', () => playRound('rock'))
paper.addEventListener('click', () => playRound('paper'))
let humanScore = 0;
let computerScore = 0;
let draws = 0;

let result = document.createElement('div')
container.appendChild(result)
result.textContent = `Score — human: ${humanScore} | computer: ${computerScore} | draws: ${draws}`



function getComputerChoice() {
    let hand = Math.floor(Math.random() * 3) + 1
    
    if (hand === 1) {
        return "rock"
        
    } else if (hand === 2) {
        return "paper"
    } else {
        return "scissors"
    }
    
}


function playRound(humanChoice) {
    const human = humanChoice
    const computer = getComputerChoice()
    let round = document.createElement('p')
    container.appendChild(round)
    const humanWins =
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper");
    
    if (human === computer) {
        round.textContent = "It's a draw"
        draws += 1
        
    } else if (humanWins) {
        round.textContent = `You win! ${human} beats ${computer}`;
        humanScore += 1
    } else {
        round.textContent = `You lose! ${computer} beats ${human}`;
        computerScore += 1
    }
    
    result.textContent = `Score — human: ${humanScore} | computer: ${computerScore} | draws: ${draws}`
    if (humanScore === 5) {
        alert(`you won ${humanScore} vs ${computerScore}`);
        endGame()
        
        
    }
    if (computerScore === 5) {
        alert(`you lost ${humanScore} vs ${computerScore}`)
        endGame()
        
    }
}
function endGame() {
    draws = 0
    humanScore = 0
    computerScore = 0
    result.textContent = `Score — human: ${humanScore} | computer: ${computerScore} | draws: ${draws}`
    let pArr = container.querySelectorAll('p')
    
    pArr.forEach(round => {
        round.remove()
    })
}


