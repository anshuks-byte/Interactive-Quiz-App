// ==========================================================================
// MASTER CORE DATASETS (THE 4 COHORTS)
// Easy to Medium level HTML, CSS, and JavaScript configurations.
// ==========================================================================
const quizQuestionCollections = [
    [
        { question: "Which HTML5 element is structurally used to wrap tangential metadata or sidebar info?", options: ["<section>", "<aside>", "<nav>", "<div class='side'>"], correct: 1 },
        { question: "What is the primary default behavior of absolute elements relative to a standard static parent?", options: ["Positions relative to body", "Positions relative to immediately parent line", "Positions relative to viewport", "Stays inside document flow"], correct: 0 },
        { question: "Which JavaScript declaration keyword prevents native reassignment bounds?", options: ["var", "let", "const", "volatile"], correct: 2 },
        { question: "How can you make a box sizing behavior calculate borders inside explicit dimensions?", options: ["box-sizing: content-box", "box-sizing: border-box", "padding: include", "margin: explicit"], correct: 1 },
        { question: "What is the standard dynamic output of console.log(typeof NaN)?", options: ["'number'", "'NaN'", "'undefined'", "'object'"], correct: 0 },
        { question: "Which HTML tag is natively recommended for embedding responsive scripting loops?", options: ["<code-loop>", "<style>", "<script>", "<link>"], correct: 2 },
        { question: "What does the array method .pop() directly achieve in modern execution environments?", options: ["Removes starting element", "Appends terminal element", "Removes final element", "Reverses structural sequence"], correct: 2 },
        { question: "Which CSS property specifies layered stacking positions on overlapping grids?", options: ["position", "layer-weight", "z-index", "float-order"], correct: 2 },
        { question: "What basic equality operator checks values explicitly without triggering implicit type coercion?", options: ["==", "=", "===", "!=="], correct: 2 },
        { question: "Which meta attribute controls initial viewport responsive scale systems on phones?", options: ["name='viewport'", "name='screen'", "charset='UTF-8'", "http-equiv"], correct: 0 }
    ],
    [
        { question: "Which attribute value forces native anchor navigation elements to launch inside separate tabs?", options: ["target='_self'", "target='_parent'", "target='_blank'", "target='_new'"], correct: 2 },
        { question: "What is the structural meaning of a standard HTTP 404 response payload indicator?", options: ["Server internal error", "Resource not found", "Request access authorized", "Connection protocol redirect"], correct: 1 },
        { question: "How do you select an element with an explicit id of 'main-frame' inside CSS sheets?", options: [".main-frame", "#main-frame", "main-frame", "*main-frame"], correct: 1 },
        { question: "Which array operational call produces a shallow sequence copy slice without structural alteration?", options: [".splice()", ".slice()", ".shift()", ".push()"], correct: 1 },
        { question: "What is the structural purpose of HTML5 alt attributes deployed inside image lines?", options: ["Defines rendering filter templates", "Provides fallback descriptive accessibility text", "Triggers high-definition media files", "Identifies author copyright"], correct: 1 },
        { question: "Which CSS positioning variant anchors layout containers permanently against the active viewport window?", options: ["absolute", "relative", "fixed", "static"], correct: 2 },
        { question: "What is the evaluated output expression consequence of ('5' + 5) inside JS engines?", options: ["10", "'55'", "NaN", "TypeError"], correct: 1 },
        { question: "Which tag line captures standard structural site headers in semantic markup logic?", options: ["<head>", "<top>", "<header>", "<section-top>"], correct: 2 },
        { question: "What execution window call schedules infinite iterative functional loops across specified milliseconds?", options: ["setTimeout()", "setInterval()", "requestAnimationFrame()", "delayAction()"], correct: 1 },
        { question: "Which display option enables comprehensive single-axis flex alignment structural tools?", options: ["display: flex", "display: grid", "display: block-inline", "display: auto-flex"], correct: 0 }
    ],
    [
        { question: "What clean array prototype call executes a localized loop over items without producing mutation outputs?", options: [".map()", ".forEach()", ".reduce()", ".filter()"], correct: 1 },
        { question: "Which CSS background scaling variant clips graphics cleanly while maintaining proportions to fill vectors?", options: ["background-size: contain", "background-size: cover", "background-size: 100%", "background-size: stretch"], correct: 1 },
        { question: "What is the correct logical syntax sequence for writing a standard JS ternary evaluation line?", options: ["condition ? value1 : value2", "condition : value1 ? value2", "if (condition) ? value1", "value1 : value2 ? condition"], correct: 0 },
        { question: "Which HTML5 container holds specialized standalone illustrations, photos, or diagrams safely?", options: ["<aside>", "<section>", "<figure>", "<media-box>"], correct: 2 },
        { question: "How do you apply a clean italic formatting style onto paragraph typography using CSS text codes?", options: ["font-style: italic", "font-weight: italic", "text-decoration: italic", "type-variant: slant"], correct: 0 },
        { question: "What standard method converts JSON string formats back into concrete JavaScript structural data objects?", options: ["JSON.stringify()", "JSON.parse()", "JSON.objectify()", "Data.toObject()"], correct: 1 },
        { question: "Which CSS selector targets every single distinct structural item active across a DOM tree?", options: ["div", "body", "*", "html"], correct: 2 },
        { question: "What default visibility boolean consequence defines empty variables created without assignment?", options: ["null", "undefined", "false", "NaN"], correct: 1 },
        { question: "Which native unit adapts directly to the specific font-size assigned to root HTML structural points?", options: ["em", "px", "rem", "vh"], correct: 2 },
        { question: "What is the functional purpose of utilizing modern HTML5 semantic structural markup files?", options: ["Speeds engine interpretation", "Enhances standard accessibility and SEO indexing layouts", "Minimizes output bundle metrics", "Blocks browser caching anomalies"], correct: 1 }
    ],
    [
        { question: "What is the primary action consequence of invoking preventDefault() during click actions?", options: ["Terminates browser event bubbling paths", "Aborts standard default browser response actions", "Deletes target active element definitions", "Triggers garbage tracking cycles"], correct: 1 },
        { question: "Which CSS layout engine focuses directly on dual-axis tabular structural grid configurations?", options: ["Flexbox", "Floats", "Grid", "Inline-Blocks"], correct: 2 },
        { question: "What outcome values emerge when comparing an execution line running (5 === '5')?", options: ["true", "false", "undefined", "TypeError"], correct: 1 },
        { question: "Which input type value renders radio-style alternative choice dials inside forms?", options: ["type='checkbox'", "type='radio'", "type='select'", "type='dial'"], correct: 1 },
        { question: "What keyword provides reference context handles matching immediate scope containment parents?", options: ["super", "this", "parent", "scope"], correct: 1 },
        { question: "Which CSS attribute shifts structural boundaries outward creating safe spacer zones between cards?", options: ["padding", "margin", "border-spacing", "gap-weight"], correct: 1 },
        { question: "What core array operational engine updates lists by filtering matching items out into new structures?", options: [".filter()", ".map()", ".every()", ".push()"], correct: 0 },
        { question: "Which special character cluster anchors multi-line string interpolation statements in modern JS tracks?", options: ["' ' single quotes", "\" \" double quotes", "` ` backticks", "[ ] brackets"], correct: 2 },
        { question: "How do you specify horizontal centring mechanics on flexible columns inside Flexbox layout sheets?", options: ["align-items: center", "justify-content: center", "text-align: center", "content-align: center"], correct: 1 },
        { question: "What basic DOM property dynamically modifies core textual content nodes safely without interpreting HTML?", options: ["innerHTML", "textContent", "className", "setAttribute"], correct: 1 }
    ]
];

// ==========================================================================
// CENTRAL SYSTEM OPERATIONAL VARIABLES
// Simple tracking states written clearly.
// ==========================================================================
let authenticatedUser = null;
let currentQuestionSet = [];
let activeQuestionIndex = 0;
let userSelectedAnswers = []; 
let quizTimeRemaining = 900; 
let quizTimerTicker = null;
let quizStartTimeStamp = null;
let examElapsedTime = 0; 
let totalCorrectTally = 0; // Operational metric counted dynamically live

// ==========================================================================
// CACHED PAGE DOM MAP
// ==========================================================================
const pages = {
    landing: document.getElementById('landingPage'),
    auth: document.getElementById('authPage'),
    quiz: document.getElementById('quizPage'),
    performance: document.getElementById('performancePage')
};

const headerLogo = document.getElementById('headerLogo');
const authNavBtn = document.getElementById('authNavBtn');
const userProfileIcon = document.getElementById('userProfileIcon');
const userInitialText = document.getElementById('userInitialText');
const themeToggleBtn = document.getElementById('themeToggleBtn');

// ==========================================================================
// VIEW ROUTING HANDLERS
// ==========================================================================
function navigateToScreen(targetKey) {
    Object.keys(pages).forEach(key => {
        const isActive = (key === targetKey);
        pages[key].classList.toggle('active', isActive);
        pages[key].classList.toggle('hidden', !isActive);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

headerLogo.addEventListener('click', () => {
    navigateToScreen('landing');
});

authNavBtn.addEventListener('click', () => {
    navigateToScreen('auth');
});

// ==========================================================================
// ARCHITECTURAL THEME TOGGLE
// ==========================================================================
themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const icon = themeToggleBtn.querySelector('i');
    
    if (activeTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        icon.className = 'fa-solid fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fa-solid fa-sun';
    }
});

// ==========================================================================
// ACCOUNT VALIDATION GATEWAYS
// ==========================================================================
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const nameVal = document.getElementById('userNameInput').value.trim();
    const emailVal = document.getElementById('userEmailInput').value.trim();
    const passwordVal = document.getElementById('userPasswordInput').value.trim();
    
    if (!nameVal || !emailVal || !passwordVal) {
        alert("Please complete all registration lines before continuing.");
        return;
    }
    
    authenticatedUser = { name: nameVal, email: emailVal };
    
    // Assign first initial capitalized letter to user profile circle
    userInitialText.textContent = nameVal.charAt(0).toUpperCase();
    
    authNavBtn.classList.add('hidden');
    userProfileIcon.classList.remove('hidden');
    userProfileIcon.setAttribute('title', `Logged in as ${authenticatedUser.name}`);
    
    navigateToScreen('landing');
});

// ==========================================================================
// ACTIVE QUIZ INTERACTION & LIVE FEEDBACK ENGINE
// ==========================================================================
const startQuizBtn = document.getElementById('startQuizBtn');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const questionProgressText = document.getElementById('questionProgressText');
const quizTimerClock = document.getElementById('quizTimerClock');
const quizProgressBarFill = document.getElementById('quizProgressBarFill');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptionsGrid = document.getElementById('quizOptionsGrid');

startQuizBtn.addEventListener('click', () => {
    if (!authenticatedUser) {
        navigateToScreen('auth');
    } else {
        initiateQuizSession();
    }
});

function initiateQuizSession() {
    const randomIndex = Math.floor(Math.random() * quizQuestionCollections.length);
    currentQuestionSet = quizQuestionCollections[randomIndex];
    
    activeQuestionIndex = 0;
    userSelectedAnswers = [];
    totalCorrectTally = 0; 
    quizTimeRemaining = 900; 
    quizStartTimeStamp = Date.now();
    
    nextQuestionBtn.disabled = true;
    
    renderActiveQuestion();
    navigateToScreen('quiz');
    
    clearInterval(quizTimerTicker);
    quizTimerTicker = setInterval(processTimerTick, 1000);
}

function processTimerTick() {
    quizTimeRemaining--;
    
    if (quizTimeRemaining <= 0) {
        clearInterval(quizTimerTicker);
        quizTimerClock.textContent = "Time: 00:00";
        forceQuizAutoCompletion();
        return;
    }
    
    const minutes = Math.floor(quizTimeRemaining / 60);
    const seconds = quizTimeRemaining % 60;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
    
    quizTimerClock.textContent = `Time: ${formattedMinutes}:${formattedSeconds}`;
}

function renderActiveQuestion() {
    nextQuestionBtn.disabled = true;
    
    const totalQuestions = currentQuestionSet.length;
    questionProgressText.textContent = `QUESTION ${activeQuestionIndex + 1} OF ${totalQuestions}`;
    
    const percentageProgress = ((activeQuestionIndex + 1) / totalQuestions) * 100;
    quizProgressBarFill.style.width = `${percentageProgress}%`;
    
    const currentQuestionItem = currentQuestionSet[activeQuestionIndex];
    quizQuestionText.textContent = currentQuestionItem.question;
    
    quizOptionsGrid.innerHTML = "";
    
    currentQuestionItem.options.forEach((optionText, index) => {
        const optionCard = document.createElement('div');
        optionCard.className = "option-item-card";
        
        const letterBadge = String.fromCharCode(65 + index); 
        
        optionCard.innerHTML = `
            <div class="card-left-group">
                <span class="option-badge-index">${letterBadge}</span>
                <span class="option-core-text"></span>
            </div>
        `;
        optionCard.querySelector('.option-core-text').textContent = optionText;
        
        // INTERACTIVE LIVE VALIDATION EVALUATION
        optionCard.addEventListener('click', () => {
            // Guard clause to protect single choices from duplicated updates
            if (userSelectedAnswers[activeQuestionIndex] !== undefined) return;
            
            userSelectedAnswers[activeQuestionIndex] = index;
            const correctIndex = currentQuestionItem.correct;
            
            // Turn on system global locking styling boundaries across choices
            const optionCards = quizOptionsGrid.querySelectorAll('.option-item-card');
            optionCards.forEach((card, cardIdx) => {
                card.classList.add('locked');
                
                if (cardIdx === correctIndex) {
                    // Highlight correct answer in green instantly
                    card.classList.add('live-correct');
                    card.innerHTML += `<span class="feedback-status-label">Correct</span>`;
                } else if (cardIdx === index && index !== correctIndex) {
                    // Highlight wrong user choice in red instantly
                    card.classList.add('live-incorrect');
                    card.innerHTML += `<span class="feedback-status-label">Your Pick</span>`;
                }
            });
            
            if (index === correctIndex) {
                totalCorrectTally++;
            }
            
            nextQuestionBtn.disabled = false;
        });
        
        quizOptionsGrid.appendChild(optionCard);
    });

    if (activeQuestionIndex === totalQuestions - 1) {
        nextQuestionBtn.innerHTML = `Finish and View Results <i class="fa-solid fa-square-poll-vertical"></i>`;
    } else {
        nextQuestionBtn.innerHTML = `Next Question <i class="fa-solid fa-arrow-right"></i>`;
    }
}

nextQuestionBtn.addEventListener('click', () => {
    if (userSelectedAnswers[activeQuestionIndex] === undefined) return;
    
    if (activeQuestionIndex < currentQuestionSet.length - 1) {
        activeQuestionIndex++;
        renderActiveQuestion();
    } else {
        completeQuizSession();
    }
});

function forceQuizAutoCompletion() {
    alert("Exam time limit reached. Compiling metrics dashboard.");
    for (let i = 0; i < currentQuestionSet.length; i++) {
        if (userSelectedAnswers[i] === undefined) {
            userSelectedAnswers[i] = -1; 
        }
    }
    completeQuizSession();
}

function completeQuizSession() {
    clearInterval(quizTimerTicker);
    examElapsedTime = Math.floor((Date.now() - quizStartTimeStamp) / 1000);
    renderPerformanceDashboard();
}

// ==========================================================================
// METRIC SCORE BOARDS
// ==========================================================================
const performanceGreeting = document.getElementById('performanceGreeting');
const scorePercentValue = document.getElementById('scorePercentValue');
const scoreFractionValue = document.getElementById('scoreFractionValue');
const analyticTimeValue = document.getElementById('analyticTimeValue');
const analyticAccuracyValue = document.getElementById('analyticAccuracyValue');
const analyticCorrectValue = document.getElementById('analyticCorrectValue');
const analyticIncorrectValue = document.getElementById('analyticIncorrectValue');

const performanceHomeBtn = document.getElementById('performanceHomeBtn');
const retakeQuizBtn = document.getElementById('retakeQuizBtn');

function renderPerformanceDashboard() {
    const totalQuestionsCount = currentQuestionSet.length;
    const calculatedPercentage = Math.round((totalCorrectTally / totalQuestionsCount) * 100);
    const totalIncorrect = totalQuestionsCount - totalCorrectTally;
    
    scorePercentValue.textContent = calculatedPercentage;
    scoreFractionValue.textContent = `${totalCorrectTally} / ${totalQuestionsCount} Correct`;
    
    if (calculatedPercentage >= 80) {
        performanceGreeting.textContent = "Excellent Performance!";
    } else if (calculatedPercentage >= 50) {
        performanceGreeting.textContent = "Good Effort!";
    } else {
        performanceGreeting.textContent = "Keep Practicing!";
    }
    
    const minutesSpent = Math.floor(examElapsedTime / 60);
    const secondsSpent = examElapsedTime % 60;
    const formattedMin = minutesSpent < 10 ? '0' + minutesSpent : minutesSpent;
    const formattedSec = secondsSpent < 10 ? '0' + secondsSpent : secondsSpent;
    
    analyticTimeValue.textContent = `${formattedMin}:${formattedSec}`;
    analyticAccuracyValue.textContent = `${calculatedPercentage}%`;
    analyticCorrectValue.textContent = totalCorrectTally;
    analyticIncorrectValue.textContent = totalIncorrect;
    
    navigateToScreen('performance');
}

performanceHomeBtn.addEventListener('click', () => {
    navigateToScreen('landing');
});

retakeQuizBtn.addEventListener('click', () => {
    initiateQuizSession();
});