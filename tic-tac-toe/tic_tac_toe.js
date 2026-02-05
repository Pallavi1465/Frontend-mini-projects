let boxes = document.querySelectorAll(".box");
let button = document.querySelector("#resbut");
let msg = document.querySelector(".msg-con");

let turnO = true; 
const winPatterns = [
    [0, 1, 2],
     [3, 4, 5], 
     [6, 7, 8], 
    [0, 4, 8], 
    [2, 4, 6],
     [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
        } else {
            box.innerText = "X";
        }
        box.disabled = true;
        turnO = !turnO;
        checkWinner();
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            msg.innerText = `Winner! ${pos1}`;
            disableAllBoxes();
            return;
        }
    }

    
    if ([...boxes].every(box => box.innerText !== "")) {
        msg.innerText = "It's a tie! Play again!";
        disableAllBoxes();
    }
};

const disableAllBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

button.addEventListener("click", () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
    msg.innerText = "";
    turnO = true;
});

