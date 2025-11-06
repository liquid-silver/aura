// Всплывающее окно при загрузке страницы
window.addEventListener('load', function () {
    // Анонимная функция для всплывающего окна
    (function () {
        const userChoice = confirm('Приступаем?');

        if (userChoice) {
            document.querySelector('.shoe').style.display = 'flex';
        } else {
            document.getElementById('shoelessMessage').style.display = 'block';
        }
    })();
});

document.getElementById('calculateButton').addEventListener('click', function () {
    // Анонимная функция для расчета первого человека
    (function() {
        const footLength = parseFloat(document.getElementById('footLength1').value);
        const gender = document.querySelector('input[name="gender1"]:checked').value;
        const resultDiv = document.getElementById('result1');

        // Проверка введенных данных
        if (isNaN(footLength) || footLength <= 0) {
            alert('Пожалуйста, введите корректную длину стопы для человека 1');
            return;
        }

        let heelHeight, imageSrc;

        if (gender === 'male') {
            heelHeight = 1;
            imageSrc = 'images/boot2.png';
        } else {
            heelHeight = (footLength / 7).toFixed(2);

            if (heelHeight > 5) {
                imageSrc = 'images/boot3.png';
            } else {
                imageSrc = 'images/boot1.png';
            }
        }

        resultDiv.innerHTML = `
            <p>Высота каблука ${heelHeight} см.</p>
            <img src="${imageSrc}" alt="Обувь">
        `;
        resultDiv.style.display = 'block';
    })();

    // Анонимная функция для расчета второго человека
    (function() {
        const footLength = parseFloat(document.getElementById('footLength2').value);
        const gender = document.querySelector('input[name="gender2"]:checked').value;
        const resultDiv = document.getElementById('result2');

        // Проверка введенных данных
        if (isNaN(footLength) || footLength <= 0) {
            alert('Пожалуйста, введите корректную длину стопы для человека 2');
            return;
        }

        let heelHeight, imageSrc;

        if (gender === 'male') {
            heelHeight = 1;
            imageSrc = 'images/boot2.png';
        } else {
            heelHeight = (footLength / 7).toFixed(2);

            if (heelHeight > 5) {
                imageSrc = 'images/boot3.png';
            } else {
                imageSrc = 'images/boot1.png';
            }
        }

        resultDiv.innerHTML = `
            <p>Высота каблука ${heelHeight} см.</p>
            <img src="${imageSrc}" alt="Обувь">
        `;
        resultDiv.style.display = 'block';
    })();
});