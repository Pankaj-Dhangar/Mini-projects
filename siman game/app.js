let gameSeq =[];
let userSeq =[];

let btns = ["red","green","blue","yellow"];
let started = false;
let level = 0;
let highScore =0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game Started!");
        started = true;
    }
    levelUp();
});

function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(function (){
        btn.classList.remove("gameFlash");
    }, 250);

}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function (){
        btn.classList.remove("userFlash");
    }, 250);

}
function levelUp(){
    userSeq = [];
    level++;
    h2.innerText =`Level ${level}`;

    let ranIdx = Math.floor(Math.random() * 4);
    let ranCol = btns[ranIdx];
    let ranbtn = document.querySelector(`.${ranCol}`);
    // console.log(ranIdx);
    // console.log(ranbtn);
    // console.log(ranCol);
    gameSeq.push(ranCol);
    console.log(gameSeq);
    gameFlash(ranbtn);
}
function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        highScore = level;
        h2.innerHTML =`Game over! Your score was <b>${level}</b> <br>The HighScore is <b>${highScore}<b> <br>Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout (function(){
           document.querySelector("body").style.backgroundColor = "#F9F0E0";
        }, 150);
        
        reset();
    }
}
function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level =0;
}
