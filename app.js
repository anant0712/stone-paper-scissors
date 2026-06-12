let userScore =0;
let computerScore =0;

const choices = document.querySelectorAll('.choice');

const msg = document.querySelector('#msg');

let userScorePara = document.getElementById('user-score');
let computerScorePara = document.getElementById('computer-score');

const genComputerChoice = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNum = Math.floor(Math.random() * 3);
    return choices[randomNum];
};

const drawGame = () => {
    msg.innerHTML = "It's a draw!";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (winUser,userChoice,computerChoice) => {
    if (winUser) {
            userScore++;
            userScorePara.innerHTML = `${userScore}`;
        msg.innerHTML = `You wins! Your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        computerScore++;
        computerScorePara.innerHTML = `${computerScore}`;
        msg.innerHTML = `Computer wins! Computer's ${computerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }

};

const playGame = (userChoice) => {
    console.log("User choice: ", userChoice);
    // Generate computer choice
    const computerChoice = genComputerChoice();
    console.log("Computer choice: ", computerChoice);

    if (userChoice === computerChoice) {
        drawGame();
    } else{
        let winUser = true;
        if (userChoice === 'rock') {
            //paper,scissors
            winUser = computerChoice === 'scissors' ? true : false;
        }else if (userChoice === 'paper') {
            //rock,scissors
            winUser = computerChoice === 'scissors' ? false : true;
        }
        else{
            //rock,paper
            winUser = computerChoice === 'rock' ? false : true;
        }
        showWinner(winUser,userChoice,computerChoice);
    }
    

};

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
    });