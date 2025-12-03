let playerScore = 0;
let computerScore = 0;

const choices = ['rock', 'paper', 'scissors'];

// Get random choice for computer
function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

// Determine winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

// Get emoji for choice
function getEmoji(choice) {
    const emojis = {
        rock: '🪨 rock',
        paper: '📄 paper',
        scissors: '✂️ scissors'
    };
    return emojis[choice];
}

// Handle game logic
function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    // Update scores
    if (result === 'win') {
        playerScore++;
        document.getElementById('playerScore').textContent = playerScore;
    } else if (result === 'lose') {
        computerScore++;
        document.getElementById('computerScore').textContent = computerScore;
    }
    if (playerScore === 10 || computerScore === 10) {
        alert(playerScore === 10 ? 'Congratulations! You reached 10 points first!' : 'Computer reached 10 points first! Better luck next time!');
        resetGame();
        return;
    }

        // Display result
        const resultText = document.getElementById('resultText');
        const matchText = document.getElementById('matchText');

        const playerEmoji = getEmoji(playerChoice);
        const computerEmoji = getEmoji(computerChoice);

        matchText.textContent = `${playerEmoji} vs ${computerEmoji}`;

        if (result === 'win') {
            resultText.textContent = 'You Win! 🎉';
            resultText.style.color = '#28a745';
        } else if (result === 'lose') {
            resultText.textContent = 'Computer Wins! 💻';
            resultText.style.color = '#dc3545';
        } else {
            resultText.textContent = "It's a Tie! 🤝";
            resultText.style.color = '#667eea';
        }
    }

    // Reset game
    function resetGame() {
        playerScore = 0;
        computerScore = 0;
        document.getElementById('playerScore').textContent = 0;
        document.getElementById('computerScore').textContent = 0;
        document.getElementById('resultText').textContent = 'Make your choice!';
        document.getElementById('resultText').style.color = '#333';
        document.getElementById('matchText').textContent = '';
    }

    // Add event listeners to buttons
    document.querySelectorAll('.choice-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const choice = e.target.getAttribute('data-choice');
            playGame(choice);
        });
    });

