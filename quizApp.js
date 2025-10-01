const startButton = document.getElementById('button-start');
const questionHolder = document.getElementById('question');
const answerOneButton = document.getElementById('button-one');
const answerTwoButton = document.getElementById('button-two');
const answerThreeButton = document.getElementById('button-three');
const answerFourButton = document.getElementById('button-four');
const behindTheCurtain = document.querySelector('.behind-the-curtain');

class QuizQuestion {
    constructor(question, answers, correctAnswerIndex) {
        this.question = question;
        this.answers = answers;
        this.correctAnswerIndex = correctAnswerIndex;
    }
};


let questionOne = new QuizQuestion('4 + 4 = ?', ['0', '1', '16', '8'], 3);
let questionTwo = new QuizQuestion('5 * 5 = ?', ['25', '0', '1', '10'], 0);
let questionThree = new QuizQuestion('10 - 2 = ?', ['12', '20', '8', '5'], 2);
let questionFour = new QuizQuestion('40 / 2 = ?', ['42', '38', '20', '80'], 2);
//console.log(questionFour)

let questionArray = [questionOne, questionTwo, questionThree, questionFour];

function runQuizShow() {
    for (questions of questionArray) {
        questionHolder.innerText = questions.question
        answerOneButton.innerText = questions.answers[0];
        answerTwoButton.innerText = questions.answers[1];
        answerThreeButton.innerText = questions.answers[2];
        answerThreeButton.innerText = questions.answers[3];


    }
};

startButton.addEventListener('click', () => {
    behindTheCurtain.classList.remove();
    //runQuizShow();
});