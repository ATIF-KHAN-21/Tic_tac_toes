const cells = document.querySelectorAll(".cells");

const statusText = document.getElementById("status");

const restbt = document.getElementById("reset");

let curp = "X";
let gamest = ["","","","","","","","",""];

let gameA = true;

let winC = [

     [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkwin(){

    return winC.some(comb=>{
        return comb.every(idxx=>gamest[idxx]==curp);
    })
}

function restb(){
   
    curp = "X";
    gamest = ["","","","","","","","",""];

    gameA = true;

    cells.forEach(cell=>cell.textContent ='');

    statusText.textContent = `${curp}'s TURN`

}
 function hand(e){
       
    let idx = [...cells].indexOf(e.target);
    if(!gameA || gamest[idx]!==""){
        return;
    }
    gamest[idx] = curp;
    e.target.textContent  = curp;

    if(checkwin()){

        statusText.textContent = `${curp} WIN THE GAME`
        gameA = false;
    }
    else if(!gamest.includes("")){
         
        statusText.textContent = `GAME IS DRAW`;
        gameA = false;
    }
    else{

        curp = curp === 'X'?'0':'X';
        statusText.textContent = `${curp} TURNS`
    }
 }
cells.forEach(cell=>cell.addEventListener("click",hand));

restbt.addEventListener("click",restb)