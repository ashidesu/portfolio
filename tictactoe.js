
let counter = 0;
let cellGate1 = true;
let cellValue1 = "";
function XOFunction1() {
    if (cellGate1 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell1").innerHTML = "X";
            cellValue1 = "X";
        } else {
            document.getElementById("cell1").innerHTML = "O";
            cellValue1 = "O";
        }
        counter++;
        cellGate1 = false;
        winnerFunction();
    }
}
let cellValue2 = "";
let cellGate2 = true;
function XOFunction2() {
    if (cellGate2 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell2").innerHTML = "X";
            cellValue2 = "X";
        } else {
            document.getElementById("cell2").innerHTML = "O";
            cellValue2 = "O";
        }
        counter++;
        cellGate2 = false;
        winnerFunction();
    }

}
let cellValue3 = "";
let cellGate3 = true;
function XOFunction3() {
    if (cellGate3 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell3").innerHTML = "X";
            cellValue2 = "X";
        } else {
            document.getElementById("cell3").innerHTML = "O";
            cellValue2 = "O";
        }
        counter++;
        cellGate3 = false;
        winnerFunction();
    }

}
let cellValue4 = "";
let cellGate4 = true;
function XOFunction4() {
    if (cellGate4 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell4").innerHTML = "X";
            cellValue4 = "X";
        } else {
            document.getElementById("cell4").innerHTML = "O";
            cellValue4 = "O"
        }
        counter++;
        cellGate4 = false;
        winnerFunction();
    }
}
let cellValue5 = "";
let cellGate5 = true;
function XOFunction5() {
    if (cellGate5 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell5").innerHTML = "X";
            cellValue5 = "X";
        } else {
            document.getElementById("cell5").innerHTML = "O";
            cellValue5 = "O";
        }
        counter++;
        cellGate5 = false;
        winnerFunction();
    }
}
let cellValue6 = "";
let cellGate6 = true;
function XOFunction6() {
    if (cellGate6 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell6").innerHTML = "X";
            cellValue6 = "X";
        } else {
            document.getElementById("cell6").innerHTML = "O";
            cellValue6 = "O";
        }
        counter++;
        cellGate6 = false;
        winnerFunction();
    }
}
let cellValue7 = "";
let cellGate7 = true;
function XOFunction7() {
    if (cellGate7 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell7").innerHTML = "X";
            cellValue7 = "X";
        } else {
            document.getElementById("cell7").innerHTML = "O";
            cellValue7 = "O";
        }
        counter++;
        cellGate7 = false;
        winnerFunction();
    }
}
let cellValue8 = "";
let cellGate8 = true;
function XOFunction8() {
    if (cellGate8 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell8").innerHTML = "X";
            cellValue8 = "X";
        } else {
            document.getElementById("cell8").innerHTML = "O";
            cellValue8 = "O";
        }
        counter++;
        cellGate8 = false;
        winnerFunction();
    }
}
let cellValue9 = "";
let cellGate9 = true;
function XOFunction9() {
    if (cellGate9 == true) {
        if (counter % 2 == 0) {
            document.getElementById("cell9").innerHTML = "X";
            cellValue9 = "X";
        } else {
            document.getElementById("cell9").innerHTML = "O";
            cellValue9 = "O";
        }
        counter++;
        cellGate9 = false;
        winnerFunction();
    }
}




// winner loser code
function winnerFunction() {
    if (cellValue1 == "X" && cellValue2 == "X" && cellValue3 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue1 == "O" && cellValue2 == "O" && cellValue3 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue4 == "X" && cellValue5 == "X" && cellValue6 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue4 == "O" && cellValue5 == "O" && cellValue6 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue7 == "O" && cellValue8 == "O" && cellValue9 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue7 == "X" && cellValue8 == "X" && cellValue9 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }


    if (cellValue1 == "X" && cellValue4 == "X" && cellValue7 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue2 == "X" && cellValue5 == "X" && cellValue8 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue3 == "X" && cellValue6 == "X" && cellValue9 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue1 == "O" && cellValue4 == "O" && cellValue7 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue2 == "O" && cellValue5 == "O" && cellValue8 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue3 == "O" && cellValue6 == "O" && cellValue9 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }


    if (cellValue1 == "X" && cellValue5 == "X" && cellValue9 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue3 == "X" && cellValue5 == "X" && cellValue7 == "X") {
        document.getElementById("winnerBanner").innerHTML = "X wins";
        closeGame();
    }
    if (cellValue1 == "O" && cellValue5 == "O" && cellValue9 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
    if (cellValue3 == "O" && cellValue5 == "O" && cellValue7 == "O") {
        document.getElementById("winnerBanner").innerHTML = "O wins";
        closeGame();
    }
}

function draw() {
    document.getElementById("WinnerBanner").innerHTML = "Draw";
}

function closeGame() {
    cellGate1 = false;
    cellGate2 = false;
    cellGate3 = false;
    cellGate4 = false;
    cellGate5 = false;
    cellGate6 = false;
    cellGate7 = false;
    cellGate8 = false;
    cellGate9 = false;
}

function resetGame() {
    cellGate1 = true;
    cellGate2 = true;
    cellGate3 = true;
    cellGate4 = true;
    cellGate5 = true;
    cellGate6 = true;
    cellGate7 = true;
    cellGate8 = true;
    cellGate9 = true;
    cellValue1 = "";
    cellValue2 = "";
    cellValue3 = "";
    cellValue4 = "";
    cellValue5 = "";
    cellValue6 = "";
    cellValue7 = "";
    cellValue8 = "";
    cellValue9 = "";
    document.getElementById("cell1").innerHTML = "";
    document.getElementById("cell2").innerHTML = "";
    document.getElementById("cell3").innerHTML = "";
    document.getElementById("cell4").innerHTML = "";
    document.getElementById("cell5").innerHTML = "";
    document.getElementById("cell6").innerHTML = "";
    document.getElementById("cell7").innerHTML = "";
    document.getElementById("cell8").innerHTML = "";
    document.getElementById("cell9").innerHTML = "";
    document.getElementById("winnerBanner").innerHTML = "";
    counter = 0;
}