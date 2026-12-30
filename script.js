'use strict';
// Guess My Number...

let SecretNumber = Math.trunc(Math.random() * 20) + 1
let score = 20;
let HighScore = 0
document.querySelector('.check').addEventListener('click', function () {
    let Guess = Number(document.querySelector('.guess').value);
    if (!Guess || Guess <= 0) {
        document.querySelector('.message').textContent = '⛔ No Number!'
    } else if (Guess === SecretNumber) {
        document.querySelector('.message').textContent = '🎉 Correct Number!'
        document.querySelector('body').style.backgroundColor = '#60b347';

        if (score > HighScore) {
            HighScore = score;
            document.querySelector('.highscore').textContent = HighScore;
        }
    } else if (Guess !== SecretNumber) {
        if (score > 1) {
            document.querySelector('.message').textContent = Guess > SecretNumber ? '📈Too High' : '📉Too Low';
            score--;
            document.querySelector('.score').textContent = score;

        } else {
            document.querySelector('.message').textContent = 'You lost the game!'
            document.querySelector('.score').textContent = 0;

        }
    }
});

document.querySelector('.again').addEventListener('click', function () {
    score = 20;
    SecretNumber = Math.trunc(Math.random() * 20) + 1;

    document.querySelector('.message').textContent = 'Start guessing...'
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?'
    document.querySelector('.guess').value = '';
    document.querySelector('body').style.backgroundColor = '#222'
});