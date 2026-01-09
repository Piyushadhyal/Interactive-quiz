// Quiz data - questions and answers
const quizData = [
    {
        question: "Which programming language is primarily used for adding interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 2,
        explanation: "JavaScript is the primary language for adding interactivity to websites, while HTML structures content and CSS styles it."
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2,
        explanation: "CSS stands for Cascading Style Sheets, which is used to style and layout web pages."
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<script>", "<javascript>", "<js>", "<link>"],
        correct: 0,
        explanation: "The <script> tag is used to link or embed JavaScript code in an HTML document."
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Undefined"],
        correct: 2,
        explanation: "Float is not a separate data type in JavaScript. Numbers in JavaScript are all floating-point."
    },
    {
        question: "What year was JavaScript first released?",
        options: ["1990", "1995", "2000", "2005"],
        correct: 1,
        explanation: "JavaScript was created by Brendan Eich in 1995 while he was working at Netscape Communications."
    },
    {
        question: "Which method is used to add an element to the end of an array in JavaScript?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0,
        explanation: "The push() method adds one or more elements to the end of an array and returns the new length."
    },
    {
        question: "Which of these is a CSS framework?",
        options: ["React", "Bootstrap", "jQuery", "Node.js"],
        correct: 1,
        explanation: "Bootstrap is a popular CSS framework for building responsive, mobile-first websites."
    },
    {
        question: "What does the 'DOM' stand for in web development?",
        options: [
            "Document Object Model",
            "Digital Output Management",
            "Data Object Manipulation",
            "Display Orientation Mode"
        ],
        correct: 0,
        explanation: "DOM stands for Document Object Model, which is a programming interface for web documents."
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/*", "#", "--"],
        correct: 0,
        explanation: "// is used for single-line comments in JavaScript. /* ... */ is used for multi-line comments."
    },
    {
        question: "Which function is used to parse a string to an integer in JavaScript?",
        options: ["parseInt()", "parseString()", "stringToInt()", "toInteger()"],
        correct: 0,
        explanation: "parseInt() is used to parse a string and return an integer in JavaScript."
    }
];

// DOM Elements
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const scoreElement = document.getElementById('score');
const progressFill = document.getElementById('progress');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next-btn');
const prevButton = document.getElementById('prev-btn');
const submitButton = document.getElementById('submit-btn');
const restartButton = document.getElementById('restart-btn');
const resultsContainer = document.getElementById('results');
const finalScoreElement = document.getElementById('final-score');
const scorePercentageElement = document.getElementById('score-percentage');
const correctCountElement = document.getElementById('correct-count');
const incorrectCountElement = document.getElementById('incorrect-count');
const timeTakenElement = document.getElementById('time-taken');
const scoreMessageElement = document.getElementById('score-message');
const reviewButton = document.getElementById('review-btn');
const timerElement = document.getElementById('timer');

// Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = new Array(quizData.length).fill(null);
let quizCompleted = false;
let startTime = new Date();
let timerInterval;

// Initialize the quiz
function initQuiz() {
    startTime = new Date();
    startTimer();
    loadQuestion();
    updateProgress();
    
    // Add event listeners
    nextButton.addEventListener('click', nextQuestion);
    prevButton.addEventListener('click', prevQuestion);
    submitButton.addEventListener('click', submitQuiz);
    restartButton.addEventListener('click', restartQuiz);
    reviewButton.addEventListener('click', reviewAnswers);
}

// Start the timer
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
}

// Update the timer display
function updateTimer() {
    const now = new Date();
    const elapsed = new Date(now - startTime);
    const minutes = elapsed.getUTCMinutes().toString().padStart(2, '0');
    const seconds = elapsed.getUTCSeconds().toString().padStart(2, '0');
    timerElement.textContent = `${minutes}:${seconds}`;
}

// Load the current question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Update question counter
    questionCounter.textContent = `${currentQuestionIndex + 1}/${quizData.length}`;
    
    // Update question text
    questionElement.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create and append options
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        // Check if this option was previously selected by the user
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        // Create option number
        const optionNumber = document.createElement('div');
        optionNumber.classList.add('option-number');
        optionNumber.textContent = String.fromCharCode(65 + index); // A, B, C, D
        
        // Create option text
        const optionText = document.createElement('span');
        optionText.textContent = option;
        
        // Append elements
        optionElement.appendChild(optionNumber);
        optionElement.appendChild(optionText);
        
        // Add click event
        optionElement.addEventListener('click', () => selectOption(index));
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Hide feedback
    feedbackElement.classList.remove('correct', 'incorrect');
    feedbackElement.textContent = '';
    feedbackElement.style.display = 'none';
    
    // Update button states
    updateButtonStates();
}

// Handle option selection
function selectOption(optionIndex) {
    // Don't allow changing answers after quiz is completed
    if (quizCompleted) return;
    
    // Remove selected class from all options
    const options = document.querySelectorAll('.option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Add selected class to clicked option
    options[optionIndex].classList.add('selected');
    
    // Save user's answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // If quiz is not completed, show immediate feedback
    if (!quizCompleted) {
        showFeedback(optionIndex === quizData[currentQuestionIndex].correct);
    }
    
    // Update button states
    updateButtonStates();
}

// Show feedback for selected answer
function showFeedback(isCorrect) {
    const currentQuestion = quizData[currentQuestionIndex];
    
    if (isCorrect) {
        feedbackElement.textContent = `Correct! ${currentQuestion.explanation}`;
        feedbackElement.classList.remove('incorrect');
        feedbackElement.classList.add('correct');
    } else {
        feedbackElement.textContent = `Incorrect. ${currentQuestion.explanation}`;
        feedbackElement.classList.remove('correct');
        feedbackElement.classList.add('incorrect');
    }
    
    feedbackElement.style.display = 'block';
    
    // Highlight correct answer if user got it wrong
    if (!isCorrect) {
        const options = document.querySelectorAll('.option');
        options[quizData[currentQuestionIndex].correct].classList.add('correct');
        options[userAnswers[currentQuestionIndex]].classList.add('incorrect');
    }
}

// Update button states based on current question
function updateButtonStates() {
    // Previous button
    prevButton.disabled = currentQuestionIndex === 0;
    
    // Next button
    if (currentQuestionIndex === quizData.length - 1) {
        nextButton.style.display = 'none';
        submitButton.style.display = 'flex';
    } else {
        nextButton.style.display = 'flex';
        submitButton.style.display = 'none';
    }
    
    // Submit button
    submitButton.disabled = userAnswers.includes(null);
    
    // Update progress bar
    updateProgress();
}

// Update progress bar
function updateProgress() {
    const answeredQuestions = userAnswers.filter(answer => answer !== null).length;
    const progressPercentage = (answeredQuestions / quizData.length) * 100;
    progressFill.style.width = `${progressPercentage}%`;
}

// Move to next question
function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

// Move to previous question
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Submit the quiz
function submitQuiz() {
    // Calculate score
    score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer === quizData[index].correct) {
            score += 10;
            correctCount++;
        } else {
            incorrectCount++;
        }
    });
    
    // Stop timer
    clearInterval(timerInterval);
    
    // Update score display
    scoreElement.textContent = score;
    
    // Show results
    showResults(correctCount, incorrectCount);
    
    // Mark quiz as completed
    quizCompleted = true;
}

// Show results screen
function showResults(correctCount, incorrectCount) {
    // Calculate percentage
    const percentage = Math.round((score / (quizData.length * 10)) * 100);
    
    // Update results elements
    finalScoreElement.textContent = score;
    scorePercentageElement.textContent = `${percentage}%`;
    correctCountElement.textContent = correctCount;
    incorrectCountElement.textContent = incorrectCount;
    timeTakenElement.textContent = timerElement.textContent;
    
    // Set score message
    let message;
    if (percentage >= 90) {
        message = "Outstanding! You're a web development expert!";
    } else if (percentage >= 70) {
        message = "Great job! You have solid web development knowledge.";
    } else if (percentage >= 50) {
        message = "Good effort! Keep learning to improve your skills.";
    } else {
        message = "Keep practicing! Review the basics and try again.";
    }
    scoreMessageElement.textContent = message;
    
    // Hide quiz, show results
    document.querySelector('.question-container').style.display = 'none';
    document.querySelector('.controls').style.display = 'none';
    document.querySelector('.quiz-info').style.display = 'none';
    resultsContainer.style.display = 'block';
}

// Restart the quiz
function restartQuiz() {
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = new Array(quizData.length).fill(null);
    quizCompleted = false;
    
    // Reset displays
    scoreElement.textContent = '0';
    timerElement.textContent = '00:00';
    
    // Show quiz, hide results
    document.querySelector('.question-container').style.display = 'block';
    document.querySelector('.controls').style.display = 'flex';
    document.querySelector('.quiz-info').style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Restart timer
    startTime = new Date();
    startTimer();
    
    // Load first question
    loadQuestion();
}

// Review answers
function reviewAnswers() {
    // Reset to first question
    currentQuestionIndex = 0;
    
    // Show quiz interface again
    document.querySelector('.question-container').style.display = 'block';
    document.querySelector('.controls').style.display = 'flex';
    document.querySelector('.quiz-info').style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Mark quiz as completed to prevent answer changes
    quizCompleted = true;
    
    // Load first question with answer review mode
    loadQuestionForReview();
}

// Load question in review mode
function loadQuestionForReview() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Update question counter
    questionCounter.textContent = `${currentQuestionIndex + 1}/${quizData.length}`;
    
    // Update question text
    questionElement.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create and append options
    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        
        // Check if this is the correct answer
        if (index === currentQuestion.correct) {
            optionElement.classList.add('correct');
        }
        
        // Check if this was the user's answer
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
            
            // If user's answer was wrong, mark it as incorrect
            if (index !== currentQuestion.correct) {
                optionElement.classList.add('incorrect');
            }
        }
        
        // Create option number
        const optionNumber = document.createElement('div');
        optionNumber.classList.add('option-number');
        optionNumber.textContent = String.fromCharCode(65 + index); // A, B, C, D
        
        // Create option text
        const optionText = document.createElement('span');
        optionText.textContent = option;
        
        // Append elements
        optionElement.appendChild(optionNumber);
        optionElement.appendChild(optionText);
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Show explanation
    feedbackElement.textContent = currentQuestion.explanation;
    feedbackElement.classList.add('correct');
    feedbackElement.style.display = 'block';
    
    // Update button states for review mode
    updateReviewButtonStates();
}

// Update button states for review mode
function updateReviewButtonStates() {
    // Previous button
    prevButton.disabled = currentQuestionIndex === 0;
    
    // Next button
    if (currentQuestionIndex === quizData.length - 1) {
        nextButton.style.display = 'none';
        submitButton.style.display = 'none';
        
        // Show a "Back to Results" button
        const backToResultsButton = document.createElement('button');
        backToResultsButton.textContent = 'Back to Results';
        backToResultsButton.classList.add('btn', 'btn-primary');
        backToResultsButton.id = 'back-to-results-btn';
        backToResultsButton.addEventListener('click', () => {
            document.querySelector('.question-container').style.display = 'none';
            document.querySelector('.controls').style.display = 'none';
            document.querySelector('.quiz-info').style.display = 'none';
            resultsContainer.style.display = 'block';
        });
        
        // Replace next button with back to results button
        nextButton.parentNode.replaceChild(backToResultsButton, nextButton);
    } else {
        nextButton.style.display = 'flex';
        submitButton.style.display = 'none';
    }
    
    // Disable submit button in review mode
    submitButton.disabled = true;
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', initQuiz);