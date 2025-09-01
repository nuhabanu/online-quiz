const quizData = [
  {
    question: "Which language runs in a web browser?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d",
  },
  {
    question: "What does CSS stand for?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Cascading Simple Sheets",
    d: "Cars SUVs Sailboats",
    correct: "b",
  },
  {
    question: "What does HTML stand for?",
    a: "Hypertext Markup Language",
    b: "Hyper Trainer Marking Language",
    c: "Hyperlinks and Text Markup Language",
    d: "Home Tool Markup Language",
    correct: "a",
  },
  {
    question: "What year was JavaScript launched?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "none of the above",
    correct: "b",
  }
];

const quizBox = document.getElementById("quizBox");
const startBtn = document.getElementById("startBtn");

let currentQuiz = 0;
let score = 0;

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuiz = 0;
  score = 0;
  loadQuiz();
}

function loadQuiz() {
  const currentData = quizData[currentQuiz];
  quizBox.innerHTML = `
    <h2>${currentData.question}</h2>
    <ul>
      <li><label><input type="radio" name="answer" value="a"> ${currentData.a}</label></li>
      <li><label><input type="radio" name="answer" value="b"> ${currentData.b}</label></li>
      <li><label><input type="radio" name="answer" value="c"> ${currentData.c}</label></li>
      <li><label><input type="radio" name="answer" value="d"> ${currentData.d}</label></li>
    </ul>
    <button id="nextBtn">Next</button>
  `;
  document.getElementById("nextBtn").addEventListener("click", checkAnswer);
}

function checkAnswer() {
  const answerEls = document.querySelectorAll("input[name='answer']");
  let selected;
  answerEls.forEach(el => {
    if (el.checked) {
      selected = el.value;
    }
  });

  if (!selected) return; 

  if (selected === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    showResult();
  }
}

function showResult() {
  quizBox.innerHTML = `
    <h2>You scored ${score} out of ${quizData.length}</h2>
    <button onclick="startQuiz()">Restart Quiz</button>
  `;
}
