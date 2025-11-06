const loftsData = [
    {
        name: "Flamingo",
        price: 2500,
        image: "images/lofts/flamingo/room1.jpg",
        capacity: 25,
        area: 80,
        address: "Улица Марата, 31",
        metro: "м. Владимирская",
        description: "Отправьтесь в путешествие в место, где веселье взрывается яркими красками и царит атмосфера безудержного праздника. Здесь нет места скуке — только танцы до утра, смех и незабываемые эмоции.",
        orders: 156
    },
    {
        name: "Neon",
        price: 3000,
        image: "images/lofts/neon/room1.jpeg",
        capacity: 40,
        area: 130,
        address: "Набережная Обводного канала, 74",
        metro: "м. Фрунзенская",
        description: "Здесь светятся не только стены — заряжаешься ты. Танцпол, сцена, бар и безумная энергия, которая не заканчивается. Громко, ярко, без правил. Просто бронируй и пусть город запомнит твою ночь.",
        orders: 203
    },
    {
        name: "Pink",
        price: 1000,
        image: "images/lofts/pink/room4.jpg",
        capacity: 12,
        area: 40,
        address: "Банковский переулок, 3",
        metro: "м. Сенная площадь",
        description: "Нежность в каждом элементе, ведь это пространство создавалось со всей любовью нашей команды для самых чувственных встреч с близкими людьми!",
        orders: 89
    },
    {
        name: "Street",
        price: 1500,
        image: "images/lofts/street/room3.jpg",
        capacity: 18,
        area: 80,
        address: "Улица Рыбинская, 13",
        metro: "м. Обводный канал",
        description: "Пространство, где бетон, металл и граффити создают атмосферу уличной культуры — без пафоса, но с характером. Здесь всё дышит свободой: от грубоватой эстетики до мощного звука, который заставляет сердце биться чаще.",
        orders: 134
    },
    {
        name: "Liberty",
        price: 1500,
        image: "images/lofts/liberty/room1.jpg",
        capacity: 20,
        area: 60,
        address: "Набережная Обводного канала, 74",
        metro: "м. Фрунзенская",
        description: "Представьте место, где кирпичные стены помнят десятки историй: тут пели под гитару до утра, спорили о кино, запускали стартапы за бокалом виски. Это камерное пространство с характером старого города и энергетикой нового.",
        orders: 178
    },
    {
        name: "Nuance",
        price: 1750,
        image: "images/lofts/nuance/room1.jpeg",
        capacity: 25,
        area: 40,
        address: "Улица Марата, 31",
        metro: "м. Владимирская",
        description: "Это лофт для тех, кто знает: настоящая сила — в нюансах. В умении сочетать нежность с решимостью, мечты — с четким планом, индивидуальность — с поддержкой близких. Ваш проект, встреча или творческий порыв достойны этой особой атмосферы — где каждая деталь говорит: 'Ты можешь'.",
        orders: 67
    },
    {
        name: "Star",
        price: 2000,
        image: "images/lofts/star/room1.jpeg",
        capacity: 30,
        area: 60,
        address: "Банковский переулок, 3",
        metro: "м. Сенная площадь",
        description: "В самом сердце города притаилось это небольшое, но стильное пространство — место для тех, кто верит, что даже самое компактное пространство может стать центром галактики. Где собираются яркие люди, рождаются смелые идеи и случаются незабываемые события.",
        orders: 145
    },
    {
        name: "Lumen",
        price: 4000,
        image: "images/lofts/lumen/room1.jpg",
        capacity: 50,
        area: 150,
        address: "Улица Рыбинская, 13",
        metro: "м. Обводный канал",
        description: "Большой лофт в индустриальном стиле с высокими потолками, кирпичными стенами и панорамным светом. Идеален для съемок, выставок, вечеринок и масштабных проектов. Здесь рождаются идеи и запоминающиеся события.",
        orders: 192
    }
];

// ==================== ФУНКЦИИ ДЛЯ ГЛАВНОЙ СТРАНИЦЫ ====================

// Функция для получения топ-4 популярных лофтов
function getTopLofts(limit = 4) {
    return [...loftsData]
        .sort((a, b) => b.orders - a.orders)
        .slice(0, limit);
}

// Функция для создания HTML карточки лофта на главной
function createHomeLoftCard(loft) {
    return `
        <div class="card">
            <div class="info">
                <div class="head">
                    <h2>${loft.name}</h2>
                    <p>от ${loft.price} ₽</p>
                </div>
                <div class="description">
                    <img src="${loft.image}" alt="${loft.name}">
                    <div class="metrics">
                        <p>до ${loft.capacity} чел.</p>
                        <p>${loft.area} м<span class="upper">2</span></p>
                    </div>
                    <div class="location">
                        <div class="location-icon"></div>
                        <div class="address">
                            <h3>${loft.address}</h3>
                            <p>${loft.metro}</p>
                        </div>
                    </div>
                    <p>${loft.description}</p>
                </div>
            </div>
            <button class="card-button" data-loft-name="${loft.name}">Подробнее</button>
        </div>
    `;
}

// Функция для отображения топ лофтов на главной
function renderTopLofts() {
    const cardsContainer = document.querySelector('.rooms .cards');
    if (!cardsContainer) return;

    const topLofts = getTopLofts(4);
    cardsContainer.innerHTML = topLofts.map(loft => createHomeLoftCard(loft)).join('');
    addHomeCardButtonListeners();
}

// Функция для добавления обработчиков на кнопки на главной
function addHomeCardButtonListeners() {
    const buttons = document.querySelectorAll('.rooms .card-button');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const loftName = e.target.getAttribute('data-loft-name');
            // Переход на страницу лофта или открытие модального окна
            window.location.href = `loft-info.html?name=${encodeURIComponent(loftName)}`;
        });
    });
}

// ==================== ОСНОВНЫЕ ФУНКЦИИ ОТОБРАЖЕНИЯ ====================

// Функция для создания HTML карточки
function createLoftCard(loft) {
    return `
        <div class="card">
            <div class="info">
                <div class="head">
                    <p class="loft-name">${loft.name}</p>
                    <p class="loft-price">от ${loft.price} ₽</p>
                </div>
                <div class="description">
                    <img src="${loft.image}" alt="${loft.name}">
                    <div class="metrics">
                        <p>до ${loft.capacity} чел.</p>
                        <p>${loft.area} м<span class="upper">2</span></p>
                    </div>
                    <div class="location">
                        <div class="location-icon"></div>
                        <div class="address">
                            <h3>${loft.address}</h3>
                            <p>${loft.metro}</p>
                        </div>
                    </div>
                    <p>${loft.description}</p>
                </div>
            </div>
            <button class="card-button">Подробнее</button>
        </div>
    `;
}

// Функция для отображения карточек
function renderFilteredLofts(filteredLofts) {
    const cardsContainer = document.querySelector('.room-catalog .cards');
    if (!cardsContainer) return;

    if (filteredLofts.length === 0) {
        cardsContainer.innerHTML = '<div class="no-results"><p>Не найдено</p></div>';
    } else {
        cardsContainer.innerHTML = filteredLofts.map(loft => createLoftCard(loft)).join('');
        addCardButtonListeners();
    }
}

// Функция для добавления обработчиков на кнопки
function addCardButtonListeners() {
    const buttons = document.querySelectorAll('.room-catalog .card-button');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const loftName = e.target.closest('.card').querySelector('.loft-name').textContent;
            window.location.href = `loft-info.html?name=${encodeURIComponent(loftName)}`;
        });
    });
}

// ==================== ФУНКЦИИ ПОИСКА И ФИЛЬТРАЦИИ ====================

// Функция для поиска лофтов по названию
function searchLoftsByName(searchTerm) {
    if (!searchTerm.trim()) return loftsData;
    const term = searchTerm.toLowerCase().trim();
    return loftsData.filter(loft => loft.name.toLowerCase().includes(term));
}

// Функция для получения уникальных станций метро
function getUniqueMetroStations() {
    const metros = loftsData.map(loft => loft.metro);
    return [...new Set(metros)];
}

// Функция для получения выбранных станций метро
function getSelectedMetros() {
    const checkboxes = document.querySelectorAll('#metro-filters input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(checkbox => checkbox.value);
}

// Функция для фильтрации по метро
function filterLoftsByMetro(lofts, selectedMetros) {
    return selectedMetros.length === 0 ? lofts : lofts.filter(loft => selectedMetros.includes(loft.metro));
}

// ==================== ФУНКЦИИ ДИАПАЗОНОВ ====================

// Функция для получения минимальных и максимальных значений из данных
function getDataRanges() {
    const prices = loftsData.map(loft => loft.price);
    const capacities = loftsData.map(loft => loft.capacity);
    const areas = loftsData.map(loft => loft.area);
    
    return {
        price: { min: Math.min(...prices), max: Math.max(...prices) },
        capacity: { min: Math.min(...capacities), max: Math.max(...capacities) },
        area: { min: Math.min(...areas), max: Math.max(...areas) }
    };
}

// Функция для получения выбранных диапазонов
function getSelectedRanges() {
    const ranges = getDataRanges();
    
    return {
        price: {
            min: parseInt(document.getElementById('price-min')?.value || ranges.price.min),
            max: parseInt(document.getElementById('price-max')?.value || ranges.price.max)
        },
        capacity: {
            min: parseInt(document.getElementById('capacity-min')?.value || ranges.capacity.min),
            max: parseInt(document.getElementById('capacity-max')?.value || ranges.capacity.max)
        },
        area: {
            min: parseInt(document.getElementById('area-min')?.value || ranges.area.min),
            max: parseInt(document.getElementById('area-max')?.value || ranges.area.max)
        }
    };
}

// Функция для фильтрации по диапазонам
function filterLoftsByRanges(lofts, ranges) {
    return lofts.filter(loft => {
        return loft.price >= ranges.price.min && loft.price <= ranges.price.max &&
               loft.capacity >= ranges.capacity.min && loft.capacity <= ranges.capacity.max &&
               loft.area >= ranges.area.min && loft.area <= ranges.area.max;
    });
}

// Функция для обновления отображаемых значений ползунков
function updateRangeValues(type, min, max) {
    const minValue = document.getElementById(`${type}-min-value`);
    const maxValue = document.getElementById(`${type}-max-value`);
    
    if (minValue && maxValue) {
        if (type === 'area') {
            minValue.innerHTML = `${min} м<span class="upper">2</span>`;
            maxValue.innerHTML = `${max} м<span class="upper">2</span>`;
        } else if (type === 'price') {
            minValue.textContent = `${min} ₽`;
            maxValue.textContent = `${max} ₽`;
        } else {
            minValue.textContent = `${min} чел`;
            maxValue.textContent = `${max} чел`;
        }
    }
}

// ==================== ФУНКЦИИ СОРТИРОВКИ ====================

function sortLofts(lofts, sortType) {
    const sortedLofts = [...lofts];
    const sortMethods = {
        'popularity': (a, b) => b.orders - a.orders,
        'price-asc': (a, b) => a.price - b.price,
        'price-desc': (a, b) => b.price - a.price,
        'capacity-asc': (a, b) => a.capacity - b.capacity,
        'capacity-desc': (a, b) => b.capacity - a.capacity,
        'area-asc': (a, b) => a.area - b.area,
        'area-desc': (a, b) => b.area - a.area,
        'name-asc': (a, b) => a.name.localeCompare(b.name),
        'name-desc': (a, b) => b.name.localeCompare(a.name)
    };
    return sortMethods[sortType] ? sortedLofts.sort(sortMethods[sortType]) : sortedLofts;
}

// ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================

// Функция для применения всех фильтров
function applyAllFilters() {
    const searchTerm = document.getElementById('loft-search')?.value || '';
    const selectedMetros = getSelectedMetros();
    const ranges = getSelectedRanges();
    const sortType = document.getElementById('sort-select')?.value || '';
    
    let filteredLofts = searchLoftsByName(searchTerm);
    filteredLofts = filterLoftsByMetro(filteredLofts, selectedMetros);
    filteredLofts = filterLoftsByRanges(filteredLofts, ranges);
    
    const sortedLofts = sortLofts(filteredLofts, sortType);
    renderFilteredLofts(sortedLofts);
}

// Функция для создания чекбоксов метро
function createMetroFilters() {
    const metroContainer = document.getElementById('metro-filters');
    if (!metroContainer) return;

    const metros = getUniqueMetroStations();
    metroContainer.innerHTML = metros.map(metro => `
        <label class="checkbox-item">
            <input type="checkbox" value="${metro}">
            <span class="custom-checkbox"></span>
            <span class="checkbox-label">${metro}</span>
        </label>
    `).join('');
}

// Функция для инициализации ползунков
function initRangeSliders() {
    const ranges = getDataRanges();
    initRangeSlider('price', ranges.price.min, ranges.price.max, 100);
    initRangeSlider('capacity', ranges.capacity.min, ranges.capacity.max, 1);
    initRangeSlider('area', ranges.area.min, ranges.area.max, 10);
}

// Функция для инициализации одного ползунка с шагом
function initRangeSlider(type, min, max, step) {
    const minSlider = document.getElementById(`${type}-min`);
    const maxSlider = document.getElementById(`${type}-max`);
    const minValue = document.getElementById(`${type}-min-value`);
    const maxValue = document.getElementById(`${type}-max-value`);
    
    if (!minSlider || !maxSlider || !minValue || !maxValue) return;
    
    minSlider.min = minSlider.max = maxSlider.min = maxSlider.max = min;
    minSlider.max = maxSlider.max = max;
    minSlider.step = maxSlider.step = step;
    minSlider.value = min;
    maxSlider.value = max;
    
    updateRangeValues(type, min, max);
    
    minSlider.addEventListener('input', function() {
        const minVal = parseInt(this.value);
        const maxVal = parseInt(maxSlider.value);
        if (minVal + step > maxVal) {
            this.value = maxVal - step;
            updateRangeValues(type, this.value, maxVal);
        } else {
            updateRangeValues(type, minVal, maxVal);
        }
        applyAllFilters();
    });
    
    maxSlider.addEventListener('input', function() {
        const minVal = parseInt(minSlider.value);
        const maxVal = parseInt(this.value);
        if (maxVal - step < minVal) {
            this.value = minVal + step;
            updateRangeValues(type, minVal, this.value);
        } else {
            updateRangeValues(type, minVal, maxVal);
        }
        applyAllFilters();
    });
}

// Функция для обработки поиска
function handleSearch() {
    const searchInput = document.getElementById('loft-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', applyAllFilters);
    searchInput.addEventListener('focus', () => {
        searchInput.parentElement.style.borderBottomColor = 'var(--primary)';
    });
    searchInput.addEventListener('blur', () => {
        searchInput.parentElement.style.borderBottomColor = 'var(--secondary)';
    });
}

// Функция для обработки сортировки
function handleSorting() {
    const sortSelect = document.getElementById('sort-select');
    const customSelect = document.querySelector('.custom-select');
    if (!sortSelect || !customSelect) return;
    
    sortSelect.addEventListener('change', () => {
        applyAllFilters();
        sortSelect.blur();
    });
    sortSelect.addEventListener('blur', () => customSelect.classList.remove('active'));
    sortSelect.addEventListener('focus', () => customSelect.classList.add('active'));
}

// Функция для обработки фильтрации
function handleFilters() {
    const metroContainer = document.getElementById('metro-filters');
    if (metroContainer) metroContainer.addEventListener('change', applyAllFilters);
}

// Функция для сброса всех фильтров
function resetAllFilters() {
    document.getElementById('loft-search').value = '';
    document.getElementById('sort-select').value = 'popularity'; 
    
    document.querySelectorAll('#metro-filters input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    const ranges = getDataRanges();
    ['price', 'capacity', 'area'].forEach(type => {
        const minSlider = document.getElementById(`${type}-min`);
        const maxSlider = document.getElementById(`${type}-max`);
        if (minSlider && maxSlider) {
            minSlider.value = ranges[type].min;
            maxSlider.value = ranges[type].max;
            updateRangeValues(type, ranges[type].min, ranges[type].max);
        }
    });
    
    applyAllFilters();
}

// Функция для обработки кнопки сброса
function handleResetButton() {
    const resetButton = document.getElementById('cancel');
    if (resetButton) resetButton.addEventListener('click', resetAllFilters);
}

// ==================== ИНИЦИАЛИЗАЦИЯ ====================

document.addEventListener('DOMContentLoaded', function() {
    createMetroFilters();
    initRangeSliders();
    handleFilters();
    handleResetButton();

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.value = 'popularity';
    }
    
    const defaultSortedLofts = sortLofts(loftsData, 'popularity'); 
    renderFilteredLofts(defaultSortedLofts);
    handleSearch();
    handleSorting();
});