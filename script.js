let boxes = document.querySelectorAll(".box");

let reset = document.querySelector(".game-btn-reset");

let newGame = document.querySelector(".game-btn-new");

let winnerTitle = document.querySelector("#sub-heading h1")
 
let playerO=true;
const winningPropertion = [
    [0, 1, 2], 
    [0, 3, 6], 
    [0, 4, 8], 
    [1, 4, 7], 
    [2, 5, 8], 
    [2, 4, 6], 
    [6, 7, 8], 
    [3, 4, 5]
];

let boxCount=0;



boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("button was clicked");
        if(playerO){
            console.log("Player O")
            box.innerText="O";
            playerO=false;
            boxCount++;
        }
        else{
            console.log("Player X")
            box.innerText="X";
            playerO=true;
            boxCount++;
        }
        box.disabled=true;
        checkWinner();
    })
})

const checkWinner=()=>{
    let winnerFound =false;
    for(let position of winningPropertion){
        console.log(position);
        let position1 = boxes[position[0]].innerText;
        let position2 = boxes[position[1]].innerText;
        let position3 = boxes[position[2]].innerText;
        console.log(position1,position2,position3);

        if(position1 != "" && position2 !=="" && position3 != ""){
            if(position1 == position2 && position2 == position3){
                console.log(`winner is ${position1}`);
                showWinner(position1);
                winnerFound=true;
                break;
            }
        }
        
    }

    if(boxCount === 9 && winnerFound === false){
             console.log("It is a >>Draw<<");
                showDraw();
        }
    
}

const disableBoxes = ()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    })
}
const showWinner = (winner)=>{
    console.log(`the winner is ${winner}`)
    winnerTitle.innerText=`the winner is ${winner}`;
    disableBoxes();
}


const showDraw = () =>{
    winnerTitle.innerText="It's a DRAW";
    disableBoxes();
}

const resetBoxes = ()=>{
    boxes.forEach((box)=>{
        box.innerText="";
        box.disabled=false;
        boxCount=0;
    })
}
reset.addEventListener("click",resetBoxes);
newGame.addEventListener("click",resetBoxes);


