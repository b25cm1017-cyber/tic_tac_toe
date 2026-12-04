let bx= document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let nwgame = document.querySelector("#nwgame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let currentPlayer = "X";
const winpatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const enableBx=()=>{
    for(let box of bx){
        box.disabled = false;
        box.innerText="";
    }
}

const disableBx=()=>{
    for(let box of bx){
        box.disabled = true;
    }
}

const resgame=()=>{
    enableBx();
    msgContainer.classList.add("hide");
    currentPlayer="X"
  
}





bx.forEach((box)=>{
    box.addEventListener("click", ()=>{
      console.log("clicked!");
      if(currentPlayer==="X"){
box.innerText="X";
currentPlayer="O";
      }else{
        box.innerText="O";
        currentPlayer="X";
      }box.disabled = true;
      checkwins();
    });
});
const showwin= (winner)=>{
    msg.innerText= `${winner} wins!`;
    msgContainer.classList.remove("hide");
    disableBx();
}
const checkwins=()=>{
    for(p of winpatterns){
        let p1=bx[p[0]].innerText;
        let p2=bx[p[1]].innerText;
        let p3=bx[p[2]].innerText;
        if(p1!="" && p2!="" && p3!=""){
if(p1===p2 && p2===p3){
    console.log(p1 + " wins!");
    showwin(p1);
    }
}}}

resetBtn.addEventListener("click", resgame);

nwgame.addEventListener("click", resgame);