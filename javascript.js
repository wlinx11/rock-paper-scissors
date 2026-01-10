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


function getHumanChoice(){
    let humanchoice = prompt("Write your choice down below");
    return humanchoice;
}

function playGame(){

    let humanScore = 0;
    let computerScore = 0;

    for(i=0; i<5; i++){

    function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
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
    else console.log(`The human choose: ${humanChoice} and the computer choose: ${computerChoice} so its a TIE`)
}

console.log(`${i}'st round`)
playRound(getHumanChoice(), getComputerChoice());

}
if(humanScore>computerScore){
    console.log("Human wins");
}
else if(humanScore<computerScore){
    console.log("Computer wins")
}
else console.log("Tie")
}

playGame();