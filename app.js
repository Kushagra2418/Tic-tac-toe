let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; // 'true' means O's turn, 'false' means X's turn

const winPatterns = [
    [0,1,2], [0,3,6], [0,4,8], 
    [1,4,7], [2,5,8], [2,4,6], 
    [3,4,5], [6,7,8]
];

// Function to reset the game
const resetGame = () => {
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Function to show the winner
const showWinner = (winner) => {
    msg.innerText = ` Congratulations! The winner is ${winner} `;
    msgContainer.classList.remove("hide");  // Show message
    disableBoxes(); // Stop further moves
};

// Function to check for a winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("winner", pos1Val);
                showWinner(pos1Val); // Display winner
                return; // Exit function
            }
        }
    }
};

// Disable all boxes when the game is won
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};

// Enable boxes when resetting the game
const enableBoxes = () => {
    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
    });
};

// Add event listener to each box
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true; // Prevent clicking again
        checkWinner(); // Check for a winner
    });
});

// Add event listeners to reset buttons
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
