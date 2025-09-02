let userscore = 0;
let comscore = 0;
const choices = document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");

const userscorepara =document.querySelector("#user-score");
const comscorepara =document.querySelector("#com-score");

const gencomchoice =()=>{
    const option =["rock","paper","scissors"];
     const ranidx = Math.floor(Math.random ()* 3);
     return option[ranidx];
};

const drawgame = ()=>{
    console.log("Game was draw");
    msg.innerText="Game was draw .play again";
    msg.style.backgroundColor="#1d3557";

};

const showWinner =(userWin,userchoice,compChoice)=>{
    if (userWin){
    userscore++;
    userscorepara.innerText =userscore; 
    msg.innerText=`You win! your ${userchoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    } else{
        comscore++;
        comscorepara.innerText =comscore;
        msg.innerText=`You lose ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";

    }
};

const playgame = (userchoice)=>{
  const compChoice = gencomchoice();
    if (userchoice === compChoice){
        drawgame();
    }else {
        let userWin  = true;
        if(userchoice === "rock"){
            userWin = compChoice === "paper"? false : true;
        } else if( userchoice === "paper"){
            userWin = compChoice === "scissors"?false:true;
        }else{
            userWin = compChoice === "rock"? false:true;
        }
        showWinner(userWin , userchoice ,compChoice);
    }

};

choices .forEach((choice) =>{
   choice.addEventListener("click",()=>{
    const userchoice = choice.getAttribute("id")
        playgame(userchoice);
   });
});
