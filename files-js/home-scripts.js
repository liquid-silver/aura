
// Функция для рендеринга мероприятий на главной
function renderHomeEvents() {
    const eventsContainer = document.querySelector('.events .cards');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = eventsData.map(event => `
        <div class="card ${event.class}">
            <div class="for-img">
                <img src="${event.image}" alt="${event.name}" loading="lazy">
            </div>
            <p>${event.name}</p>
        </div>
    `).join('');

    addEventModalListeners();
}

// Функция для добавления обработчиков модального окна мероприятий
function addEventModalListeners() {
    const eventCards = document.querySelectorAll('.events .card');
    
    eventCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const event = eventsData[index];
            openEventModal(event);
        });
    });
}

// Функция для открытия модального окна мероприятия
function openEventModal(event) {
    const popapName = document.getElementById('popap_name');
    const popapImg = document.getElementById('popap_img');
    const popapPrice = document.querySelector('.popap_price');
    const popapDescription = document.querySelector('.popap_description');
    
    if (popapName) popapName.textContent = event.name;
    if (popapImg) {
        popapImg.src = event.image;
        popapImg.alt = event.name;
    }
    if (popapPrice) popapPrice.textContent = event.price;
    if (popapDescription) popapDescription.textContent = event.description;
    
    const popap = document.querySelector('.popap');
    const body = document.querySelector('body');
    
    popap.classList.add('active');
    body.style.overflow = 'hidden';
}

// Инициализация главной страницы
document.addEventListener('DOMContentLoaded', function() {
    renderTopLofts();
    renderHomeEvents();
    initModal();
});

// Функция для инициализации модального окна
function initModal() {
    const popap = document.querySelector('.popap');
    const popapClose = document.querySelector('.popap_close');
    const body = document.querySelector('body');
    
    if (popapClose) {
        popapClose.addEventListener('click', function() {
            popap.classList.remove('active');
            setTimeout(() => {
                body.style.overflow = 'visible';
            }, 800);
        });
    }
    
    // Закрытие по клику вне модального окна
    window.addEventListener('click', function(event) {
        if (event.target === popap) {
            popap.classList.remove('active');
            setTimeout(() => {
                body.style.overflow = 'visible';
            }, 800);
        }
    });
}