let gameSeq = [];
let userSeq = [];

let highest = 0;

let btns = ["yellow", "red", "purple", "green"];
 
let started = false;
let level = 0;

let h2 = document.querySelector('h2');
let h3 = document.querySelector('.Highest'); 

document.addEventListener("keypress", function () {
    if (started == false){
        started = true;
        console.log("Game is started");

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("gameFlash");
    setTimeout (function(){
        btn.classList.remove("gameFlash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout (function(){
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp () {
    level++;
    userSeq = [];
    h2.innerText = `Level ${level}`;
    console.log(level);

    let random = Math.floor(Math.random() * 4);
    let randomColor = btns[random];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);

    gameFlash (randomBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]){
        if (userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level - 1}</b> <br> Press any key to start.`;
        document.body.style.backgroundColor = "red";
        setTimeout ( function () {
            document.body.style.backgroundColor = "white";
        },1000);
        reset();
    }
}

function btnPress () {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    
    console.log(userSeq);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset () {
    started = false;
    if (highest < level ) {
        highest = level - 1;
        level = 0
    } else {
        level = 0;
    }
    h3.innerHTML = `Highest Score : ${highest}`;
    gameSeq = [];
    userSeq = [];
}