let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const userScorepara=document.querySelector("#user-score")
const compScorepara=document.querySelector("#computer-score")

const GenCompChoice=()=>{
    const options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const draw=()=>{
 
    msg.innerText="Game was draw. play again!"
    msg.style.backgroundColor="yellow"
}

const showWinner=(userWin,userChoice, compChoice)=>{
    if(userWin){
        userScore++
        userScorepara.innerText=userScore
        msg.innerText=`You win ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green"
    }else{
        compScore++
        compScorepara.innerText=compScore
        msg.innerText=`You Lost!  ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red"
        
    }
}


const playGame=(userChoice)=>{
    console.log("userchoice = ",userChoice)
    // Generating computer choice..->modular
    const compChoice=GenCompChoice();
    console.log("compchoice= ",compChoice)

    if(userChoice===compChoice){
        draw()
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true
        }else if(userChoice==="paper"){
           userWin= compChoice==="scissor"?false:true
        }else{
            userWin=compChoice==="rock"? false:true
        }
        showWinner(userWin, userChoice,compChoice)
    }
}

choices.forEach((choice)=>{

    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
  
        playGame(userChoice)
    })
})