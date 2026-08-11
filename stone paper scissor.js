
let computer = document.querySelector("#computer");
let winner = document.querySelector("#winner");

document.querySelector("#stone").addEventListener("click", function () {
    game("stone");
});

document.querySelector("#paper").addEventListener("click", function () {
    game("paper");
});

document.querySelector("#scissor").addEventListener("click", function () {
    game("scissor");
});

function game(str){

    let choice = ["stone","paper","scissor"];

    let computerchoice = choice[Math.floor(Math.random()*3)];

    computer.innerText = `Computer Choice : ${computerchoice}`;

    if(str===computerchoice){
        winner.innerText = "🤝 Tie";
    }

    else if(str==="stone" && computerchoice==="paper"){
        winner.innerText = "❌ Computer Won";
    }

    else if(str==="paper" && computerchoice==="stone"){
        winner.innerText = "🎉 You Won";
    }

    else if(str==="scissor" && computerchoice==="paper"){
        winner.innerText = "🎉 You Won";
    }

    else if(str==="paper" && computerchoice==="scissor"){
        winner.innerText = "❌ Computer Won";
    }

    else if(str==="stone" && computerchoice==="scissor"){
        winner.innerText = "🎉 You Won";
    }

    else if(str==="scissor" && computerchoice==="stone"){
        winner.innerText = "❌ Computer Won";
    }
}