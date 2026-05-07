let firstNum = document.getElementById('firstNum');
let secondNum = document.getElementById('secondNum');
let operator = document.getElementById('operators');
let answer = document.querySelector('.answer')
let result = document.querySelector('.result')
let input = document.getElementById('enter')
let submitBtn = document.getElementById('Submit')
let nextBtn = document.getElementById('Next')

let num1 = Math.floor((Math.random()*20) + 1)
firstNum.innerText = num1;
let num2 = Math.floor((Math.random()*10) + 1)
secondNum.innerText = num2
const operators = ['+', '-', '*', '^', '%']
let opr = operators[Math.floor(Math.random()*operators.length)]
operator.innerText = opr

let score = 0;
let total = 0;

let scoreEl = document.getElementById("score");
let totalEl = document.getElementById("total");

function updateScore(isCorrect) {
    total++;

    if (isCorrect) {
        score++;
    }

    scoreEl.innerText = score;
    totalEl.innerText = total;
}

let answered = false;

// input 
function handleInput(event) {
    if(answered) return;

    let userInput = Number(input.value);

    let correctOutput;
    switch(opr){
        case '+': correctOutput = num1 + num2; break;
        case '-': correctOutput = num1 - num2; break;
        case '*': correctOutput = num1 * num2; break;
        case '^': correctOutput = (num1 ** num2); break;
        case '%': correctOutput = num1 % num2; break;   
        default: return;
    }

    
    if (input.value.trim() === "") {
        result.innerText = "Please enter an answer!";
        return;
    } 
    if (isNaN(userInput)) {
        result.innerText = "Please enter digits only!";
        return;
    } 

    answered = true;
    // if (correctOutput === userInput){
    //     result.innerText = "✔️ Wohooo! Your answer is correct.";
    //     updateScore(true);
    // } else {
    //     result.innerText = `❌ Aree! Correct answer is ${correctOutput}.`;
    //     updateScore(false);
    // }

    // Remove old classes first
    result.classList.remove("correct", "wrong");

    if (correctOutput === userInput){
        result.innerText = "✔ Wohooo! Your answer is correct.";
        result.classList.add("correct"); // ✅ add animation
        updateScore(true);
    } else {
        result.innerText = `✖ Aree! Correct answer is ${correctOutput}.`;
        result.classList.add("wrong"); // ✅ add animation
        updateScore(false);
    }

    input.focus();
    input.select();
}


// Handle events
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleInput(event);
  }
});

submitBtn.addEventListener('click', handleInput);


// Next button
nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {
  //clear input
  input.value = "";

  //clear result text
  result.innerText = "";

  answered = false;

  result.classList.remove("correct", "wrong");

  //generate new numbers + operator
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;

  const operators = ['+', '-', '*', '%', '^'];
  opr = operators[Math.floor(Math.random() * operators.length)];

  //update UI
  document.getElementById("firstNum").innerText = num1;
  document.getElementById("secondNum").innerText = num2;
  document.getElementById("operators").innerText = opr;

  //focus input for better UX
  input.focus();
}