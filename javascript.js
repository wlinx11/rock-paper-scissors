let humanScore = 0;
let computerScore = 0;

let btns = document.querySelector("#btns")
btns.addEventListener("click", playRound);

let score = document.querySelector("#score");
let displayHuman = document.createElement("p");
let displayComputer = document.createElement("p");
let displayWinner = document.createElement("p");

function getComputerChoice(){
    let computerChoice = Math.floor(Math.random()*3)+1;
    if (computerChoice == 1){
        return "rock";
    }
    else if (computerChoice == 2){
        return "paper";
    }
    else if (computerChoice == 3){
        return "scissors";
    }
}


function getHumanChoice(e){
    return e.target.textContent.toLowerCase();
}

    function playRound(e){

    let humanChoice = getHumanChoice(e);
    let computerChoice = getComputerChoice();

    if (humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "paper" && computerChoice === "rock" || humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        console.log(`Human: ${humanChoice} beats Computer: ${computerChoice}`);
        console.log("The Human wins the round. Human: "+ humanScore+ " Computer: "+computerScore);

    }
    else if (computerChoice === "rock" && humanChoice === "scissors" || computerChoice === "paper" && humanChoice === "rock" || computerChoice === "scissors" && humanChoice === "paper"){
        computerScore++;
        console.log(`Computer: ${computerChoice} beats Human: ${humanChoice}`);
        console.log("The Computer wins the round. Human: "+ humanScore+ " Computer: "+computerScore);
    }
    else console.log(`The human choose: ${humanChoice} and the computer choose: ${computerChoice} so its a TIE`);

    

    displayHuman.textContent = `The human score is: ${humanScore}`;
    displayComputer.textContent = `The computer score is: ${computerScore}`;

    score.appendChild(displayHuman);
    score.appendChild(displayComputer);

    if(humanScore == 5){
        displayWinner.textContent = "human wins";
        score.appendChild(displayWinner);
    }
    else if(computerScore == 5){
        displayWinner.textContent = "The computer wins";
        score.appendChild(displayWinner);
    }
}