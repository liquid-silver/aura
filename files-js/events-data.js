const eventsData = [
    {
        name: "День рождения",
        price: "от 5000 ₽",
        image: "images/events/birthday.jpeg",
        description: "Создадим незабываемую атмосферу для вашего дня рождения! Индивидуальный декор, музыкальное сопровождение и внимание к каждой детали сделают ваш праздник по-настоящему особенным.",
        class: "birthday"
    },
    {
        name: "Корпоратив", 
        price: "от 8000 ₽",
        image: "images/events/corporative.jpg",
        description: "Профессиональная организация корпоративных мероприятий любого масштаба. Командные игры, нетворкинг и отдых в стильном лофт-пространстве.",
        class: "corporative"
    },
    {
        name: "Для двоих",
        price: "от 3000 ₽",
        image: "images/events/date.jpg", 
        description: "Романтическая атмосфера для особенных моментов. Уютная обстановка, приглушенный свет и индивидуальный подход для вашего свидания.",
        class: "date"
    },
    {
        name: "Свадьба",
        price: "от 15000 ₽",
        image: "images/events/wedding.jpg",
        description: "Организация свадебных торжеств в уникальном стиле. Пространство преобразится под вашу тематику, создавая волшебную атмосферу самого важного дня.",
        class: "wedding"
    },
    {
        name: "Девичник",
        price: "от 6000 ₽",
        image: "images/events/bachelorette.jpg",
        description: "Яркий и незабываемый девичник в кругу подруг! Тематические украшения, фотозона и развлечения для идеального праздника.",
        class: "bachelorette"
    },
    {
        name: "Выпускной",
        price: "от 7000 ₽",
        image: "images/events/graduate.jpg",
        description: "Организация выпускных для школ и вузов. Современное пространство, качественный звук и световое оборудование для танцев до утра.",
        class: "graduate"
    },
    {
        name: "Караоке-вечеринка",
        price: "от 4500 ₽", 
        image: "images/events/karaoke.jpeg",
        description: "Профессиональная караоке-система с обширным репертуаром. Яркий свет, сцена и атмосфера настоящего шоу для вас и ваших друзей.",
        class: "karaoke"
    },
    {
        name: "Детский праздник",
        price: "от 4000 ₽",
        image: "images/events/kids.jpg",
        description: "Безопасное и веселое пространство для детских праздников. Аниматоры, игровые зоны и тематическое оформление для маленьких гостей.",
        class: "kids"
    },
    {
        name: "Интерактивные игры",
        price: "от 3500 ₽",
        image: "images/events/games.jpg",
        description: "Организация игровых вечеринок: квизы, настольные игры, VR-развлечения. Современный формат отдыха для дружеских компаний.",
        class: "games"
    }
];

// Функция для создания HTML карточки мероприятия на главной
function createHomeEventCard(event) {
    return `
        <div class="card ${event.class}">
            <div class="for-img">
                <img src="${event.image}" alt="${event.name}" loading="lazy">
            </div>
            <p>${event.name}</p>
        </div>
    `;
}

// Функция для создания HTML карточки мероприятия для страницы каталога
function createCatalogEventCard(event) {
    return `
        <div class="card ${event.class}">
            <div class="info">
                <div class="head">
                    <p class="event-name">${event.name}</p>
                    <p class="event-price">${event.price}</p>
                </div>
                <div class="description">
                    <img src="${event.image}" alt="${event.name}" loading="lazy">
                    <p>${event.description}</p>
                </div>
            </div>
            <button class="card-button">Забронировать</button>
        </div>
    `;
}

// Функция для рендеринга мероприятий на главной
function renderHomeEvents() {
    const eventsContainer = document.querySelector('.events .cards');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = eventsData.map(event => createHomeEventCard(event)).join('');
    addEventModalListeners();
}

// Функция для рендеринга мероприятий в каталоге
function renderCatalogEvents() {
    const eventsContainer = document.querySelector('.event-catalog .cards');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = eventsData.map(event => createCatalogEventCard(event)).join('');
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
    
    // Показываем модальное окно
    const popap = document.querySelector('.popap');
    const body = document.querySelector('body');
    
    popap.classList.add('active');
    body.style.overflow = 'hidden';
}

document.addEventListener('DOMContentLoaded', function() {
    renderHomeEvents(); // для главной страницы
    renderCatalogEvents(); // для страницы мероприятий
});