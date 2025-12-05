// Game state
let score = 0;
let questionCount = 0;
let currentQuestion = null;
let currentDifficulty = 'easy';
let questionsAnswered = 0;

// Difficulty levels and point values
const DIFFICULTY_LEVELS = {
    easy: { name: 'Easy', points: 10, threshold: 0 },
    medium: { name: 'Medium', points: 25, threshold: 50 },
    hard: { name: 'Hard', points: 50, threshold: 150 },
    expert: { name: 'Expert', points: 100, threshold: 300 }
};

// Questions database organized by difficulty
const QUESTIONS = {
    easy: [
        {
            question: "What year were the San Francisco 49ers founded?",
            options: ["1946", "1950", "1944", "1948"],
            correct: 0
        },
        {
            question: "What is the name of the 49ers' home stadium?",
            options: ["Candlestick Park", "Levi's Stadium", "Oracle Park", "AT&T Park"],
            correct: 1
        },
        {
            question: "How many Super Bowls have the 49ers won?",
            options: ["4", "5", "6", "3"],
            correct: 1
        },
        {
            question: "What are the 49ers' team colors?",
            options: ["Red and Gold", "Red and White", "Red and Black", "Gold and Black"],
            correct: 0
        },
        {
            question: "Who is the 49ers' current head coach (as of 2024)?",
            options: ["Kyle Shanahan", "Jim Harbaugh", "Bill Walsh", "George Seifert"],
            correct: 0
        },
        {
            question: "What conference do the 49ers play in?",
            options: ["AFC", "NFC", "Both", "Neither"],
            correct: 1
        },
        {
            question: "What division do the 49ers play in?",
            options: ["NFC East", "NFC West", "NFC North", "NFC South"],
            correct: 1
        },
        {
            question: "Which quarterback led the 49ers to their first Super Bowl victory?",
            options: ["Steve Young", "Joe Montana", "Jeff Garcia", "Alex Smith"],
            correct: 1
        },
        {
            question: "What is the 49ers' mascot?",
            options: ["Sourdough Sam", "Gold Rush", "Niner", "The Miner"],
            correct: 0
        },
        {
            question: "In which city are the 49ers located?",
            options: ["Los Angeles", "San Francisco", "Oakland", "San Jose"],
            correct: 1
        }
    ],
    medium: [
        {
            question: "Which 49ers quarterback won Super Bowl MVP in Super Bowl XXIX?",
            options: ["Joe Montana", "Steve Young", "Jeff Garcia", "Alex Smith"],
            correct: 1
        },
        {
            question: "Who caught 'The Catch' in the 1981 NFC Championship Game?",
            options: ["Jerry Rice", "Dwight Clark", "John Taylor", "Terrell Owens"],
            correct: 1
        },
        {
            question: "Which 49ers player holds the record for most career receiving yards?",
            options: ["Terrell Owens", "Jerry Rice", "John Taylor", "Anquan Boldin"],
            correct: 1
        },
        {
            question: "What was the score of Super Bowl XXIV?",
            options: ["49ers 55, Broncos 10", "49ers 38, Dolphins 16", "49ers 20, Bengals 16", "49ers 26, Chargers 17"],
            correct: 0
        },
        {
            question: "Which 49ers running back rushed for over 1,000 yards in 2019?",
            options: ["Frank Gore", "Raheem Mostert", "Carlos Hyde", "Matt Breida"],
            correct: 1
        },
        {
            question: "Who was the 49ers' first overall draft pick in 2005?",
            options: ["Alex Smith", "Aaron Rodgers", "Vernon Davis", "Patrick Willis"],
            correct: 0
        },
        {
            question: "Which 49ers coach won the most Super Bowls?",
            options: ["Bill Walsh", "George Seifert", "Jim Harbaugh", "Kyle Shanahan"],
            correct: 0
        },
        {
            question: "What year did the 49ers move from Candlestick Park to Levi's Stadium?",
            options: ["2013", "2014", "2015", "2016"],
            correct: 1
        },
        {
            question: "Which 49ers player was known as 'The Minister of Defense'?",
            options: ["Ronnie Lott", "Charles Haley", "Reggie White", "Deion Sanders"],
            correct: 1
        },
        {
            question: "How many times did Joe Montana win Super Bowl MVP?",
            options: ["2", "3", "4", "1"],
            correct: 1
        }
    ],
    hard: [
        {
            question: "Which 49ers quarterback threw for 6 touchdowns in Super Bowl XXIX?",
            options: ["Joe Montana", "Steve Young", "Jeff Garcia", "Alex Smith"],
            correct: 1
        },
        {
            question: "What was the name of the 49ers' defensive scheme under Bill Walsh?",
            options: ["3-4 Defense", "4-3 Defense", "West Coast Offense", "Flex Defense"],
            correct: 3
        },
        {
            question: "Which 49ers player intercepted a pass in Super Bowl XXIII to seal the victory?",
            options: ["Ronnie Lott", "Eric Wright", "Tim McKyer", "Don Griffin"],
            correct: 0
        },
        {
            question: "What was Jerry Rice's jersey number?",
            options: ["80", "81", "84", "88"],
            correct: 0
        },
        {
            question: "Which 49ers player was the first to rush for 2,000 yards in a season?",
            options: ["Roger Craig", "Frank Gore", "Ricky Watters", "Garrison Hearst"],
            correct: 0
        },
        {
            question: "What year did the 49ers complete 'The Drive' to win Super Bowl XXIII?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 1
        },
        {
            question: "Which 49ers defensive back was known as 'The Hitman'?",
            options: ["Ronnie Lott", "Merton Hanks", "Tim McDonald", "Eric Davis"],
            correct: 0
        },
        {
            question: "What was the final score of the 49ers' first Super Bowl victory (Super Bowl XVI)?",
            options: ["26-21", "38-16", "20-16", "55-10"],
            correct: 0
        },
        {
            question: "Which 49ers tight end caught the game-winning touchdown in Super Bowl XXIII?",
            options: ["Brent Jones", "John Frank", "Russ Francis", "Vernon Davis"],
            correct: 0
        },
        {
            question: "What was the name of the 49ers' practice facility before moving to Levi's Stadium?",
            options: ["49ers Training Facility", "Marie P. DeBartolo Sports Centre", "49ers Complex", "Santa Clara Training Center"],
            correct: 1
        }
    ],
    expert: [
        {
            question: "Which 49ers player was the first to record 100+ receptions in a single season?",
            options: ["Jerry Rice", "Terrell Owens", "Anquan Boldin", "Michael Crabtree"],
            correct: 0
        },
        {
            question: "What was the exact date of 'The Catch'?",
            options: ["January 10, 1982", "January 10, 1981", "January 11, 1982", "January 9, 1982"],
            correct: 0
        },
        {
            question: "Which 49ers quarterback threw the pass for 'The Catch'?",
            options: ["Joe Montana", "Steve Young", "Jeff Kemp", "Matt Cavanaugh"],
            correct: 0
        },
        {
            question: "What was the name of the 49ers' defensive coordinator during their first Super Bowl run?",
            options: ["George Seifert", "Bill McPherson", "Ray Rhodes", "Pete Carroll"],
            correct: 0
        },
        {
            question: "Which 49ers player holds the record for most career interceptions?",
            options: ["Ronnie Lott", "Eric Wright", "Tim McDonald", "Merton Hanks"],
            correct: 0
        },
        {
            question: "What was the 49ers' record in the 1984 regular season?",
            options: ["15-1", "14-2", "13-3", "16-0"],
            correct: 0
        },
        {
            question: "Which 49ers player was the first to win NFL Offensive Player of the Year?",
            options: ["Jerry Rice", "Joe Montana", "Roger Craig", "Steve Young"],
            correct: 2
        },
        {
            question: "What was the name of the 49ers' original owner?",
            options: ["Eddie DeBartolo", "Tony Morabito", "Denise DeBartolo York", "Jed York"],
            correct: 1
        },
        {
            question: "Which 49ers player was known as 'The Ultimate Weapon'?",
            options: ["Jerry Rice", "Terrell Owens", "Roger Craig", "John Taylor"],
            correct: 0
        },
        {
            question: "What was the 49ers' original home stadium before Candlestick Park?",
            options: ["Kezar Stadium", "Stanford Stadium", "Oakland Coliseum", "Memorial Stadium"],
            correct: 0
        }
    ]
};

// DOM elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const scoreElement = document.getElementById('score');
const difficultyElement = document.getElementById('difficulty');
const questionCountElement = document.getElementById('question-count');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const pointsValue = document.getElementById('points-value');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const finalScore = document.getElementById('final-score');
const finalQuestions = document.getElementById('final-questions');
const finalDifficulty = document.getElementById('final-difficulty');

// Initialize game
function init() {
    startBtn.addEventListener('click', startGame);
    playAgainBtn.addEventListener('click', resetGame);
}

// Start the game
function startGame() {
    score = 0;
    questionCount = 0;
    questionsAnswered = 0;
    currentDifficulty = 'easy';
    
    updateUI();
    showScreen('game-screen');
    loadNextQuestion();
}

// Reset and restart game
function resetGame() {
    score = 0;
    questionCount = 0;
    questionsAnswered = 0;
    currentDifficulty = 'easy';
    
    updateUI();
    showScreen('start-screen');
}

// Show specific screen
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Update difficulty based on score
function updateDifficulty() {
    if (score >= DIFFICULTY_LEVELS.expert.threshold) {
        currentDifficulty = 'expert';
    } else if (score >= DIFFICULTY_LEVELS.hard.threshold) {
        currentDifficulty = 'hard';
    } else if (score >= DIFFICULTY_LEVELS.medium.threshold) {
        currentDifficulty = 'medium';
    } else {
        currentDifficulty = 'easy';
    }
}

// Load next question
function loadNextQuestion() {
    updateDifficulty();
    const questions = QUESTIONS[currentDifficulty];
    const randomIndex = Math.floor(Math.random() * questions.length);
    currentQuestion = questions[randomIndex];
    
    questionCount++;
    questionsAnswered++;
    
    // Shuffle options
    const shuffledOptions = [...currentQuestion.options];
    const correctAnswer = shuffledOptions[currentQuestion.correct];
    
    // Fisher-Yates shuffle
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    
    // Find new correct index after shuffle
    const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
    
    // Update UI
    questionText.textContent = currentQuestion.question;
    questionNumber.textContent = `Question ${questionCount}`;
    pointsValue.textContent = `+${DIFFICULTY_LEVELS[currentDifficulty].points} points`;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    feedback.textContent = '';
    feedback.className = 'feedback';
    
    // Create option buttons
    shuffledOptions.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => handleAnswer(index === newCorrectIndex, button, shuffledOptions, newCorrectIndex));
        optionsContainer.appendChild(button);
    });
    
    updateUI();
}

// Handle answer selection
function handleAnswer(isCorrect, selectedButton, allOptions, correctIndex) {
    // Disable all buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.add('disabled');
        btn.disabled = true;
    });
    
    // Show correct answer
    const correctButton = Array.from(document.querySelectorAll('.option-btn'))[correctIndex];
    correctButton.classList.add('correct');
    
    if (isCorrect) {
        // Correct answer
        selectedButton.classList.add('correct');
        const points = DIFFICULTY_LEVELS[currentDifficulty].points;
        score += points;
        feedback.textContent = `Correct! +${points} points`;
        feedback.classList.add('correct');
        updateUI();
        
        // Load next question after delay
        setTimeout(() => {
            loadNextQuestion();
        }, 2000);
    } else {
        // Incorrect answer
        selectedButton.classList.add('incorrect');
        feedback.textContent = `Wrong! The correct answer was: ${allOptions[correctIndex]}`;
        feedback.classList.add('incorrect');
        
        // Game over after delay
        setTimeout(() => {
            endGame();
        }, 2000);
    }
}

// End game
function endGame() {
    finalScore.textContent = score;
    finalQuestions.textContent = questionsAnswered;
    finalDifficulty.textContent = DIFFICULTY_LEVELS[currentDifficulty].name;
    showScreen('game-over-screen');
}

// Update UI elements
function updateUI() {
    scoreElement.textContent = score;
    difficultyElement.textContent = DIFFICULTY_LEVELS[currentDifficulty].name;
    questionCountElement.textContent = questionCount;
}

// Initialize when page loads
init();

