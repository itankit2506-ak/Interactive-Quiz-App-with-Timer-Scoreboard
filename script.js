// Questions Array
const quizData = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Mark Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "2. Which CSS property changes text color?",
        options: ["font-color", "color", "text-style", "background-color"],
        correct: 1
    },
    {
        question: "3. Inside which HTML element do we put JavaScript?",
        options: ["<js>", "<scripting>", "<script>", "<javascript>"],
        correct: 2
    },
    {
        question: "4. How do you write 'Hello World' in an alert box in JS?",
        options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timerInterval;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const timeDisplay = document.getElementById("time");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const totalQuestions = document.getElementById("total-questions");

// Start Quiz
function loadQuestion() {
    resetState();
    
    let q = quizData[currentQuestion];
    questionText.innerText = q.question;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => selectOption(button, index, q.correct));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    timeLeft = 10;
    timeDisplay.innerText = timeLeft;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            nextQuestion(); // Time out hone pe next question
        }
    }, 1000);
}

function resetState() {
    clearInterval(timerInterval);
    optionsContainer.innerHTML = "";
}

function selectOption(selectedBtn, index, correctIndex) {
    clearInterval(timerInterval); // Option click karte hi timer stop

    const allButtons = optionsContainer.children;
    
    if (index === correctIndex) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct"); // Show correct answer
    }

    // Disable all buttons after choice
    Array.from(allButtons).forEach(btn => btn.disabled = true);

    // Wait 1.5s then go to next question
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    finalScore.innerText = score;
    totalQuestions.innerText = quizData.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultBox.classList.add("hide");
    quizBox.classList.remove("hide");
    loadQuestion();
}

// Initialize First Question
loadQuestion();