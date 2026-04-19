let userScore = 0;
let compScore = 0;

const reverseDict = {
    "-1": "Water 💧",
    "1": "Snake 🐍",
    "0": "Gun 🔫"
};

const choices = [-1, 0, 1];

function play(userChoice) {
    // Generate computer choice
    const computer = choices[Math.floor(Math.random() * choices.length)];
    
    // Update labels
    document.getElementById('user-choice').innerHTML = `You: <span>${reverseDict[userChoice]}</span>`;
    document.getElementById('comp-choice').innerHTML = `Computer: <span>${reverseDict[computer]}</span>`;
    
    const resultText = document.getElementById('result-text');
    
    // Remove previous animation classes
    resultText.classList.remove('animate-pop', 'win-text', 'lose-text', 'draw-text');
    
    // Force DOM reflow to restart animation
    void resultText.offsetWidth; 
    
    if (computer === userChoice) {
        resultText.innerText = "🤝 Draw!";
        resultText.classList.add('draw-text');
    } else if (
        (userChoice === 1 && computer === -1) || 
        (userChoice === -1 && computer === 0) || 
        (userChoice === 0 && computer === 1)
    ) {
        resultText.innerText = "🎉 You Win!";
        resultText.classList.add('win-text');
        userScore++;
        document.getElementById('user-score').innerText = userScore;
    } else {
        resultText.innerText = "😢 You Lose!";
        resultText.classList.add('lose-text');
        compScore++;
        document.getElementById('comp-score').innerText = compScore;
    }
    
    // Trigger animation
    resultText.classList.add('animate-pop');
}
