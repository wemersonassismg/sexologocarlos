const questions = [
    {
        question: "Você acha que a penetração é a coisa mais importante no sexo para dar prazer as mulheres?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    },
    {
        question: "Você consegue ter controle da sua ejaculação?",
        options: ["SIM", "NÃO"],
        correct: 0 // SIM
    },
    {
        question: "Você sabe onde fica localizado o clitóris no corpo da mulher?",
        options: ["SIM", "NÃO"],
        correct: 0 // SIM
    },
    {
        question: "Você acha errado a mulher usar um vibrador durante o sexo?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    },
    {
        question: "Você tem o hábito de pular as preliminares e ir direto para a penetração?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    },
    {
        question: "Você gosta de experimentar coisas novas e diferentes durante o sexo?",
        options: ["SIM", "NÃO"],
        correct: 0 // SIM
    },
    {
        question: "Quando a mulher não atinge o orgasmo você acha que o problema foi seu desempenho sexual?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    },
    {
        question: "Na maioria das vezes, durante o sexo, você procura fazer coisas que a mulher gosta para que ela também atinja o orgasmo?",
        options: ["SIM", "NÃO"],
        correct: 0 // SIM
    },
    {
        question: "Você se automedica com Tadalafila, Viagra ou qualquer outro medicamento de para ereção por medo ou vergonha de decepcionar a mulher?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    },
    {
        question: "Durante o sexo, você fica tentando imitar a performance dos atores pornô?",
        options: ["SIM", "NÃO"],
        correct: 1 // NÃO
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionNum = document.getElementById('current-question-num');
const totalQuestions = document.getElementById('total-questions');
const progressBar = document.getElementById('progress-bar');
const finalScore = document.getElementById('final-score');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    totalQuestions.textContent = questions.length;
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionNum.textContent = currentQuestionIndex + 1;

    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Reset state
    optionsContainer.innerHTML = '';
    nextBtn.classList.add('hidden');

    // Create options
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, selectedButton) {
    const question = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === question.correct) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        // Highlight correct answer
        // Note: Since there are only 2 options, this is easy.
        // If correct is 0, highlight button 0. If correct is 1, highlight button 1.
        buttons[question.correct].classList.add('correct');
    }

    nextBtn.classList.remove('hidden');

    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScore.textContent = score;

    // Logic based on the provided table
    if (score === 0) {
        resultTitle.textContent = "Atenção Urgente 🚨";
        resultMessage.textContent = "Você teve 0 respostas apropriadas, isso significa que você deve dar uma atenção especial a sua vida sexual e principalmente buscar desenvolver de forma urgente as suas habilidades na cama.";
    } else if (score >= 1 && score <= 4) {
        resultTitle.textContent = "Precisa Melhorar ⚠️";
        resultMessage.textContent = `Você teve ${score} respostas apropriadas, isso é muito pouco. Você precisa de forma urgente melhorar as suas habilidades na cama.`;
    } else if (score >= 5 && score <= 7) {
        resultTitle.textContent = "Bom, mas pode melhorar 👍";
        resultMessage.textContent = `Você teve ${score} respostas apropriadas, o que é uma quantidade boa, mas ainda é necessário que você desenvolva mais as suas habilidades na cama.`;
    } else if (score >= 8 && score <= 9) {
        resultTitle.textContent = "Ótimo Desempenho 🌟";
        resultMessage.textContent = `Você teve ${score} respostas apropriadas, o que é uma quantidade ótima, porém ainda existem alguns pontos que você pode melhorar no que diz respeito às suas habilidades na cama.`;
    } else if (score === 10) {
        resultTitle.textContent = "Excelente! 🏆";
        resultMessage.textContent = `Você teve 10 respostas apropriadas. Parabéns, você tem ótimas habilidades na cama. Continue aprendendo novas habilidades para se tornar cada vez melhor.`;
    }

    // Show CTA
    const ctaContainer = document.getElementById('cta-container');
    ctaContainer.classList.remove('hidden');
}
