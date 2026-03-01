const questions=[
    {
        question: "Which is largest animal in the world?",
        answers:[
            {
                text:"Shark",check:"false"
            },
            {
                text:"Blue Whale",check:"true"
            },
            {
                text:"Elephant",check:"false"
            },
            {
                text:"Giraffe",check:"false"
            }
        ]
    },
    {
        question: "Which is largest desert in the world?",
        answers:[
            {
                text:"Kalahari",check:"false"
            },
            {
                text:"Gobi",check:"false"
            },
            {
                text:"Sahara",check:"false"
            },
            {
                text:"Antarctica",check:"true"
            }
        ]
    },
    {
        question: "what is the factorial of 5?",
        answers:[
            {
                text:"127",check:"false"
            },
            {
                text:"90",check:"false"
            },
            {
                text:"120",check:"true"
            },
            {
                text:"78",check:"false"
            }
        ]
    },
    {
        question: "Which is smallest continent in the world?",
        answers:[
            {
                text:"Asia",check:"false"
            },
            {
                text:"Australia",check:"true"
            },
            {
                text:"Arctic",check:"false"
            },
            {
                text:"Africa",check:"false"
            }
        ]
    },
    {
        question: "Who is the founder of Python?",
        answers:[
            {
                text:"John V.wiked",check:"false"
            },
            {
                text:"Blue Johnes",check:"false"
            },
            {
                text:"Guido van Rossum.",check:"true"
            },
            {
                text:"Mary s.Lukiri",check:"false"
            }
        ]
    }
];

const questionElement=document.getElementById("question");
const answerButton=document.getElementById("answer");
const nextButton=document.getElementById("next-btn");

let cQuestionIndex=0;
let score=0;

function startQuiz(){
    cQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();

}

function showQuestion(){
    resetState();
    let cQuestion=questions[cQuestionIndex];
    let questionNo=cQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+cQuestion.question;

    cQuestion.answers.forEach(answers =>{
        const button=document.createElement("button");
        button.innerHTML=answers.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answers.check){
            button.dataset.check=answers.check;
        }
        button.addEventListener("click",selectAnswer);
    });
}function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.check==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button=>{
        if(button.dataset.check==="true"){
        button.classList.add("correct");
    }
    button.disabled=true;
    });
    nextButton.style.display="block";
    
}

function showScores(){
    resetState();
    questionElement.innerHTML=`Your score is ${score} out of ${questions.length} !`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display="block";
}

function handleNextButton(){
    cQuestionIndex++;
    if(cQuestionIndex<questions.length){
        showQuestion();
    }
    else{
        showScores();
    }
}

nextButton.addEventListener("click",()=>{
    if(cQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();