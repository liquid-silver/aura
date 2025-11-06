
// скрипт для работы шапки
let lastScroll = 0;
const header = document.querySelector('.page-header');
const contactsHeight = document.querySelector('.header-contacts').offsetHeight;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > contactsHeight) {
        // Скролл вниз — скрываем контакты
        header.classList.add('hide-contacts');
    } else {
        // Скролл вверх — показываем контакты
        header.classList.remove('hide-contacts');
    }

    lastScroll = currentScroll;
});


// скрипт для работы мобильного меню
(function () {
    var menu = document.getElementById('main-menu');
    var toggleBtn = document.getElementById('toggle-menu');
    var closeBtn = document.getElementById('close-menu');

    toggleBtn.addEventListener('click', function (event) {
        event.preventDefault();
        menu.classList.toggle('is-open');
        menu.classList.remove('is-close');
    });

    closeBtn.addEventListener('click', function (event) {
        event.preventDefault();
        menu.classList.remove('is-open');
        menu.classList.add('is-close');
    });
})();
