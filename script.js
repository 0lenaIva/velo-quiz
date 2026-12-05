const questions = [
    {
        number: "1/9",
        question: "Який трюк намагався виконати американський райдер Пол Басагоїтія під час фатального падіння на Red Bull Rampage у 2015 році, яке призвело до тяжкої травми хребта?",
        answers: [
            "А) Фронтфліп",
            "Б) 360 градусів з гребеня",
            "В) Чистий дроп в обрив без трюків",
            "Г) Бекфліп"
        ],
        correct: 3
    },
    {
        number: "2/9",
        question: "Що означає біла майка з п'ятьма горизонтальними смугами кольорів олімпійських кілець («веселкова майка»), яку присуджує UCI?",
        answers: [
            "Лідер загального заліку Кубка світу UCI",
            "Найкращий молодий гонщик віком до 25 років",
            "Чинний чемпіон світу у своїй дисципліні"
        ],
        correct: 2
    },
    {
        number: "3/9",
        question: "Яка з класичних одноденних гонок («Монументів велоспорту») є найстарішою в історії?",
        answers: [
            "А) Париж — Рубе",
            "Б) Льєж — Бастонь — Льєж",
            "В) Тур Фландрії",
            "Г) Джиро ді Ломбардія"
        ],
        correct: 1
    },
    {
        number: "4/9",
        question: "Яка трекова дисципліна є багатоборством, що включає кілька різних гонок (скретч, темпову, гонку з вибуванням та гонку за очками) протягом одного змагального дня?",
        answers: [
            "А) Медісон",
            "Б) Кейрін",
            "В) Омніум",
            "Г) UAV"
        ],
        correct: 2
    },
    {
        number: "5/9",
        question: "Який британський спринтер у 2024 році виграв свій рекордний 35-й етап на «Тур де Франс», побивши вічний рекорд Едді Меркса?",
        answers: [
            "А) Бредлі Віггінс",
            "Б) Кріс Фрум",
            "В) Джерейнт Томас",
            "Г) Марк Кавендіш"
        ],
        correct: 3
    },
    {
        number: "6/9",
        question: "Коли відбулася перша велогонка у світі?",
        answers: [
            "31 травня 1868",
            "1 серпня 1700",
            "23 серпня 1901",
            "Дуже давно"
        ],
        correct: 0
    },
    {
        number: "7/9",
        question: "Який був абсолютний рекорд швидкості на велосипеді?",
        answers: [
            "58.6 км/год",
            "29 км/год",
            "245.08 км/год"
        ],
        correct: 2
    },
    {
        number: "8/9",
        question: "У якій культовій серії велофільмів кінця 1990-х років (частини 1–4) знімався Бретт Тіппі, закріпивши за собою звання «Директора гарного настрою»?",
        answers: [
            "А) The Collective",
            "Б) Life Cycles",
            "В) Kranked",
            "Г) Where the Trail Ends"
        ],
        correct: 2
    },
    {
        number: "9/9",
        question: "Чим закінчилося одне з візуально найстрашніших падінь в історії Red Bull Rampage, коли американський райдер Ніколай Рогаткін зірвався з 15-метрового вертикального обриву, а його шолом розколовся від удару об скелі?",
        answers: [
            "А) Він не зламав жодної кістки",
            "Б) Евакуацією гелікоптером у реанімацію",
            "В) Завершенням спортивної кар'єри",
            "Г) Дискваліфікацією за порушення меж траси"
        ],
        correct: 0
    },
    {
        number: "Додаткове",
        question: "Як називається легендарний 18-метровий обрив у штаті Юта, з якого Джош Бендер намагався стрибнути на гірському велосипеді, ставши іконою екстремального фрірайду?",
        answers: [
            "А) Crankworx",
            "Б) Jah Drop",
            "В) Whistler Drop",
            "Г) Red Bull Rampage"
        ],
        correct: 1
    }
];

const facts = [
    "Першу задокументовану велогонку провели 31 травня 1868 року в парку Сен-Клу поблизу Парижа на дистанції близько 1200 метрів.",
    "Веселкову майку чемпіона світу UCI можна носити лише у тій дисципліні та категорії, у якій здобуто титул (наприклад, у шосейній гонці або роздільному старті).",
    "Омніум в олімпійському велотреку об'єднує чотири окремі дисципліни: скретч, темпову гонку, гонку з вибуванням і гонку за очками.",
    "Гонка «Льєж — Бастонь — Льєж» уперше відбулася у 1892 році, через що за нею закріпилося прізвисько «La Doyenne» («Старенька»)."
];

const intervalFact = 3;

document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.querySelector("#start_screen") || document.querySelector("#start-screen");
    const quizScreen = document.querySelector("#quiz") || document.querySelector("#quiz-screen");
    const startBtn = document.querySelector("#btn1") || document.querySelector("#start-btn");

    if (!quizScreen) return;

    quizScreen.innerHTML = `
        <div id="quiz-box">
            <p id="progress-text"></p>
            <h2 id="question-text"></h2>
            <div id="answer-container"></div>
        </div>
        <div id="result-screen" class="hide">
            <p id="result-text"></p>
            <button id="restart-btn" type="button">Пройти ще раз</button>
        </div>
    `;

    let factScreen = document.querySelector("#fact-screen");
    if (!factScreen) {
        factScreen = document.createElement("section");
        factScreen.id = "fact-screen";
        factScreen.className = "hide";
        factScreen.innerHTML = `
            <div class="fact-card">
                <p class="fact-lebel">Цікавий факт</p>
                <p class="fact-text"></p>
                <button type="button" id="next-btn">Далі</button>
            </div>
        `;
        document.body.appendChild(factScreen);
    }

    const quizBox = document.querySelector("#quiz-box");
    const progressText = document.querySelector("#progress-text");
    const questionText = document.querySelector("#question-text");
    const answersContainer = document.querySelector("#answer-container");
    const resultScreen = document.querySelector("#result-screen");
    const resultText = document.querySelector("#result-text");
    const restartBtn = document.querySelector("#restart-btn");
    const factText = factScreen.querySelector(".fact-text");
    const nextBtn = factScreen.querySelector("#next-btn");

    let index = 0;
    let score = 0;
    let isAnswering = false;
    let factIndex = 0;

    function showQuestion(q) {
        if (!questionText || !answersContainer || !q) return;

        isAnswering = false;
        answersContainer.replaceChildren();
        questionText.textContent = q.question;

        if (progressText) {
            progressText.textContent = q.number
                ? `Питання ${q.number} (${index + 1} з ${questions.length})`
                : `Питання ${index + 1} з ${questions.length}`;
        }

        q.answers.forEach((answer, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = answer;
            btn.classList.add("answer-btn");
            btn.addEventListener("click", () => checkAnswer(i, btn));
            answersContainer.appendChild(btn);
        });
    }

    function advanceAfterAnswer() {
        index++;
        if (index < questions.length) {
            startScreen?.classList.add("hide");
            factScreen.classList.add("hide");
            resultScreen?.classList.add("hide");
            quizScreen.classList.remove("hide");
            quizBox?.classList.remove("hide");
            showQuestion(questions[index]);
        } else {
            showResult();
        }
    }

    function openFactScreen() {
        const currentFact = facts[factIndex % facts.length];
        factIndex++;

        startScreen?.classList.add("hide");
        quizScreen.classList.add("hide");
        resultScreen?.classList.add("hide");
        factScreen.classList.remove("hide");

        if (factText) {
            factText.textContent = currentFact;
        }

        if (nextBtn) {
            nextBtn.textContent = index + 1 < questions.length ? "Далі" : "До результату";
        }
    }

    function checkAnswer(answerIndex, clickedBtn) {
        if (isAnswering) return;
        isAnswering = true;

        const currentQ = questions[index];
        const allButtons = answersContainer.querySelectorAll(".answer-btn");
        allButtons.forEach((btn) => {
            btn.disabled = true;
        });

        if (answerIndex === currentQ.correct) {
            score++;
            clickedBtn.classList.add("correct");
        } else {
            clickedBtn.classList.add("wrong");
            allButtons[currentQ.correct]?.classList.add("correct");
        }

        setTimeout(() => {
            const answeredCount = index + 1;
            if (answeredCount % intervalFact === 0 && answeredCount < questions.length) {
                openFactScreen();
            } else {
                advanceAfterAnswer();
            }
        }, 650);
    }

    function showResult() {
        if (!resultText || !quizBox || !resultScreen) return;

        const total = questions.length;
        const acc = total > 0 ? Math.round((score / total) * 100) : 0;

        startScreen?.classList.add("hide");
        factScreen.classList.add("hide");
        quizScreen.classList.remove("hide");
        quizBox.classList.add("hide");
        resultScreen.classList.remove("hide");
        resultText.textContent = `Твій результат: ${score}/${total} (${acc}%)`;
    }

    function startGame() {
        if (!Array.isArray(questions) || questions.length === 0) return;

        index = 0;
        score = 0;
        factIndex = 0;
        isAnswering = false;

        startScreen?.classList.add("hide");
        factScreen.classList.add("hide");
        resultScreen?.classList.add("hide");
        quizBox?.classList.remove("hide");
        quizScreen.classList.remove("hide");

        showQuestion(questions[index]);
    }

    function showStartScreen() {
        startScreen?.classList.remove("hide");
        quizScreen.classList.add("hide");
        factScreen.classList.add("hide");
        resultScreen?.classList.add("hide");
    }

    nextBtn?.addEventListener("click", advanceAfterAnswer);
    startBtn?.addEventListener("click", startGame);
    restartBtn?.addEventListener("click", startGame);

    showStartScreen();
});