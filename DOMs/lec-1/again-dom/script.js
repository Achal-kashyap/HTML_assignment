
let board = document.getElementById("board");
let result = document.getElementById("result");
let player = "X";
let gameOver = false;

for (let i = 0; i < 9; i++) {
    let box = document.createElement("button");
    board.appendChild(box);
    box.addEventListener("click", function() {
        if (box.innerHTML == "" && gameOver == false) {
            box.innerHTML =player;
            let b = board.children;
            if (
                (b[0].innerHTML == player && b[1].innerHTML == player && b[2].innerHTML == player) ||
                (b[3].innerHTML == player && b[4].innerHTML == player && b[5].innerHTML == player) ||
                (b[6].innerHTML == player && b[7].innerHTML == player && b[8].innerHTML == player) ||
                (b[0].innerHTML == player && b[3].innerHTML == player && b[6].innerHTML == player) ||
                (b[1].innerHTML == player && b[4].innerHTML == player && b[7].innerHTML == player) ||
                (b[2].innerHTML == player && b[5].innerHTML == player && b[8].innerHTML == player) ||
                (b[0].innerHTML == player && b[4].innerHTML == player && b[8].innerHTML == player) ||
                (b[2].innerHTML == player && b[4].innerHTML == player && b[6].innerHTML == player))
                {
                result.innerHTML = "Player " + player + " Wins!";
                gameOver = true;

            }

            else if (
                b[0].innerHTML!="" &&
                 b[1].innerHTML!="" &&
                b[2].innerHTML!= "" &&
                b[3].innerHTML!= "" &&
                b[4].innerHTML!= "" &&
                b[5].innerHTML!= "" &&
                b[6].innerHTML!= "" &&
                b[7].innerHTML!= "" &&
                b[8].innerHTML!= ""
            ) {
                result.innerHTML = "Match Draw!";
                gameOver = true;
            }
            else {
                if (player == "X") {
                    player = "O";
                }
                else {
                    player = "x";
                }
                result.innerHTML = "Player " + player + " Turn";
            }
        }
    });
}
document.getElementById("reset").addEventListener("click", function() {
    let b = board.children;
    for (let i = 0; i < 9; i++) {
        b[i].innerHTML = "";
    }
    player = "X";
    gameOver = false;
    result.innerHTML = "Player x Turn";
});
