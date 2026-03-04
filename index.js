const output = document.getElementById("output");
const minNum = 1;
const maxNum = 100;

// Heng variable te hi pawnah kan dah chhuak ang, tichuan click apiangin a in-reset lo ang
let randomNumber = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
let attempts = 0;

function checkGuess() {
    const guessInput = document.getElementById("guessInput");
    const userGuess = parseInt(guessInput.value);

    // Number a type lut em tih kan check hmasa phawt ang
    if (isNaN(userGuess)){
        output.innerHTML = "Please enter a valid number.😒";
        return; // Heta tang hian function a tawp nghal ang
    }

    attempts++; // A guess apiangin attempt a pung ang

    if (userGuess < minNum || userGuess > maxNum){
        output.innerHTML = "Please enter a number between 1 and 100.😒";
    }
    else if(userGuess < randomNumber){
        output.innerHTML = "Too low! Try again.😁";
    }
    else if(userGuess > randomNumber){
        output.innerHTML = "Too high! Try again.😁";
    }
    else if(userGuess === randomNumber){
        // A GUESS DIK LAI:
        output.innerHTML = `Congrats Babe😘💕! You've guessed the number ${randomNumber} in ${attempts} attempts. <br><br> <i>Game is reset! Try guessing the new number.🙃</i>`;
        
        // HETAH HIAN KAN RESET ANG:
        randomNumber = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum; // Number thar a siam leh ang
        attempts = 0; // Attempt 0 ah a let leh ang
        guessInput.value = ""; // Input box a rawn ti ruak leh ang
    }
}

window.onload = function() {
    alert("Welcome to the Number Guessing Game!😊 Try to guess the number between 1 and 100.");
}