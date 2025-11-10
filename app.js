const choices = ["stone","paper","scissor"]
const choiceArray = document.querySelectorAll(".choice")
let divMsg = document.querySelector(".msg")
let user_score = document.querySelector("#user-score")
let comp_score = document.querySelector("#comp-score")
let resetBtn = document.querySelector("#reset-btn")
let userScore = 0;
let compScore = 0;

choiceArray.forEach((choice)=>{
    choice.addEventListener("click",()=>{
    const choiceId  = choice.getAttribute("id")
    const compChoice = computerChoice()
    if(choiceId===compChoice){
        divMsg.innerText = "Draw"
        divMsg.style.backgroundColor = "blue" 
    }else if((choiceId=="paper"&&compChoice=="stone")||(choiceId=="scissor"&&compChoice=="paper")||(choiceId=="stone"&&compChoice=="scissor")){
        divMsg.innerText = "You won"
        divMsg.style.backgroundColor = "green" 
        userScore++;
        user_score.innerText = userScore
    }else{
        divMsg.innerText = "Computer won"
        divMsg.style.backgroundColor = "red" 
        compScore++;
        comp_score.innerText = compScore
    }
})
})

let computerChoice = ()=>{
    return choices[Math.round(Math.random()*3)]
}

resetBtn.onclick = ()=>{
    user_score.innerText = "0"
    comp_score.innerText = "0"
}