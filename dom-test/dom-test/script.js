// Переменные состояния
let currentQuestionIndex = -1;
let answeredQuestions = [];
let correctAnswersCount = 0;
let questionsOrder = [];

// DOM элементы
const questionsSection = document.getElementById('questions-section');
const questionSection = document.getElementById('question-section');
const questionsContainer = document.getElementById('questions-container');
const answersContainer = document.getElementById('answers-container');
const statsElement = document.getElementById('stats');
const questionStatsElement = document.getElementById('question-stats');
const answerModal = document.getElementById('answer-modal');
const modalQuestion = document.getElementById('modal-question');
const modalAnswer = document.getElementById('modal-answer');
const modalExplanation = document.getElementById('modal-explanation');
const closeModal = document.getElementById('close-modal');

// Инициализация теста
function initTest() {
    // Создаем случайный порядок вопросов
    questionsOrder = [...Array(testData.length).keys()].sort(() => Math.random() - 0.5);
    
    // Отображаем вопросы
    renderQuestions();
    
    // Обновляем статистику
    updateStats();
}

// Отображение списка вопросов
function renderQuestions() {
    questionsContainer.innerHTML = '';
    
    questionsOrder.forEach((questionIndex, displayIndex) => {
        const question = testData[questionIndex];
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        
        if (answeredQuestions.includes(questionIndex)) {
            questionItem.classList.add('disabled');
            // Отвеченные вопросы не кликабельны до конца теста
            if (answeredQuestions.length === testData.length) {
                // Только когда все вопросы отвечены, делаем их кликабельными для просмотра ответов
                questionItem.classList.remove('disabled');
                questionItem.addEventListener('click', () => showAnswerInModal(questionIndex));
            }
        } else {
            questionItem.addEventListener('click', () => showQuestion(questionIndex));
        }
        
        questionItem.textContent = `${displayIndex + 1}. ${question.question}`;
        questionsContainer.appendChild(questionItem);
    });
    
    // Если все вопросы отвечены, показываем статистику
    if (answeredQuestions.length === testData.length) {
        statsElement.classList.add('visible');
        
        // Меняем заголовок
        document.querySelector('#questions-section .section-title').textContent = 'Вопросы закончились';
        
        // Делаем все вопросы кликабельными для просмотра ответов
        document.querySelectorAll('.question-item').forEach(item => {
            item.classList.remove('disabled');
            const questionIndex = questionsOrder[Array.from(questionsContainer.children).indexOf(item)];
            item.addEventListener('click', () => showAnswerInModal(questionIndex));
        });
    }
}

// Показать вопрос
function showQuestion(questionIndex) {
    currentQuestionIndex = questionIndex;
    const question = testData[questionIndex];
    
    // Очищаем контейнер ответов
    answersContainer.innerHTML = '';
    
    // Создаем блок вопроса (первая колонка)
    const questionBlock = document.createElement('div');
    questionBlock.className = 'answer-block question-block';
    questionBlock.style.position = 'relative'; // Для позиционирования маркера
    questionBlock.innerHTML = `<span class="question-number">${answeredQuestions.length + 1}.</span> ${question.question}`;
    answersContainer.appendChild(questionBlock);
    
    // Создаем случайный порядок ответов
    const answersOrder = [...Array(question.answers.length).keys()].sort(() => Math.random() - 0.5);
    
    // Добавляем ответы (остальные 3 колонки)
    answersOrder.forEach(answerIndex => {
        const answer = question.answers[answerIndex];
        const answerBlock = document.createElement('div');
        answerBlock.className = 'answer-block';
        
        const answerOption = document.createElement('div');
        answerOption.className = 'answer-option';
        answerOption.textContent = answer.text;
        answerOption.addEventListener('click', () => selectAnswer(answer.correct, answerOption, answerBlock));
        
        answerBlock.appendChild(answerOption);
        answersContainer.appendChild(answerBlock);
    });
    
    // Обновляем статистику
    updateStats();
    
    // Переключаем секции
    questionsSection.style.display = 'none';
    questionSection.style.display = 'block';
}

// Обработка выбора ответа
function selectAnswer(isCorrect, answerElement, answerBlock) {
    // Отключаем все ответы
    document.querySelectorAll('.answer-option').forEach(item => {
        item.style.pointerEvents = 'none';
    });
    
    // Добавляем анимацию тряски ВСЕМУ БЛОКУ ответа
    answerBlock.classList.add('clicked');
    
    // Добавляем маркер ответа к вопросу сразу (в правый нижний угол блока с вопросом)
    const questionBlock = document.querySelector('.question-block');
    const marker = document.createElement('span');
    marker.className = `marker ${isCorrect ? 'correct-marker' : 'incorrect-marker'}`;
    marker.innerHTML = isCorrect ? '&#10004;' : '&#10008;';
    questionBlock.appendChild(marker);
    
    // Добавляем вопрос в список отвеченных
    answeredQuestions.push(currentQuestionIndex);
    
    // Ждем окончания тряски (1 секунда) и запускаем соответствующие анимации
    setTimeout(() => {
        if (isCorrect) {
            correctAnswersCount++;
            handleCorrectAnswer();
        } else {
            handleIncorrectAnswer();
        }
    }, 1000);
}

// Обработка правильного ответа
function handleCorrectAnswer() {
    // Находим правильный ответ
    const correctAnswer = testData[currentQuestionIndex].answers.find(a => a.correct);
    const correctAnswerBlock = Array.from(document.querySelectorAll('.answer-block'))
        .find(block => block.textContent.includes(correctAnswer.text));
    
    // Убираем неправильные ответы вниз
    document.querySelectorAll('.answer-block').forEach(block => {
        if (!block.classList.contains('question-block') && block !== correctAnswerBlock) {
            block.classList.add('slide-down');
        }
    });
    
    // После того как неправильные ответы улетели, начинаем расширение правильного ответа
    setTimeout(() => {
        // Подготавливаем блок для расширения
        correctAnswerBlock.classList.add('correct-answer-expanding');
        
        // Сохраняем оригинальный текст
        const originalText = correctAnswerBlock.textContent;
        
        // Очищаем блок и добавляем контент с анимацией
        correctAnswerBlock.innerHTML = `
            <div class="correct-answer-content">
                <div class="answer-text">${originalText}</div>
                <div class="explanation">${testData[currentQuestionIndex].explanation}</div>
            </div>
        `;
        
        // Через 5 секунд убираем ВСЕ блоки (вопрос и правильный ответ)
        setTimeout(() => {
            document.querySelectorAll('.answer-block').forEach(block => {
                block.classList.add('slide-down');
            });
            setTimeout(finishQuestion, 800);
        }, 5000);
    }, 800);
}

// Обработка неправильного ответа
function handleIncorrectAnswer() {
    // Через 3 секунды убираем ВСЕ блоки вниз (вопрос и все ответы)
    setTimeout(() => {
        document.querySelectorAll('.answer-block').forEach(block => {
            block.classList.add('slide-down');
        });
        setTimeout(finishQuestion, 800);
    }, 3000);
}

// Завершение вопроса
function finishQuestion() {
    // Обновляем статистику
    updateStats();
    
    // Возвращаемся к выбору вопросов
    questionSection.style.display = 'none';
    questionsSection.style.display = 'block';
    
    // Обновляем список вопросов
    renderQuestions();
}

// Показать ответ в модальном окне
function showAnswerInModal(questionIndex) {
    const question = testData[questionIndex];
    const correctAnswer = question.answers.find(a => a.correct);
    
    // Заполняем модальное окно
    modalQuestion.textContent = question.question;
    modalAnswer.textContent = correctAnswer.text;
    modalExplanation.textContent = question.explanation;
    
    // Показываем модальное окно
    answerModal.style.display = 'flex';
}

// Обновление статистики (единая функция для всех мест)
function updateStats() {
    const statsText = `Правильных ответов: ${correctAnswersCount} из ${answeredQuestions.length}`;
    statsElement.textContent = statsText;
    questionStatsElement.textContent = statsText;
    
    // Показываем статистику, если все вопросы отвечены
    if (answeredQuestions.length === testData.length) {
        statsElement.classList.add('visible');
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initTest();
    
    // Закрытие модального окна
    closeModal.addEventListener('click', () => {
        answerModal.style.display = 'none';
    });
    
    // Закрытие модального окна при клике вне его
    window.addEventListener('click', (e) => {
        if (e.target === answerModal) {
            answerModal.style.display = 'none';
        }
    });
});

