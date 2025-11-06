// Данные пользователя
const userData = {
    fullName: "Филимоненкова Анастасия Константиновна",
    gender: "female", // "male" или "female"
    phone: "8(921)646-56-51",
    email: "dianis@mail.ru",
    birthDate: "14.10.2003",
    photo: "images/my-photo.jpg" // если фото нет - ""
};

// Функция для загрузки данных пользователя
function loadUserData() {
    const photoElement = document.querySelector('.user-profile .main-data .photo');
    const fullNameElement = document.querySelector('.user-profile .fullname');
    const phoneElement = document.querySelector('.phone-value');
    const emailElement = document.querySelector('.email-value');
    const birthDateElement = document.querySelector('.birthdate-value');
    
    // Загружаем фото
    if (photoElement) {
        if (userData.photo) {
            // Есть реальное фото
            photoElement.style.backgroundImage = `url('${userData.photo}')`;
            photoElement.classList.add('user-photo');
        } else {
            // Используем фото по умолчанию
            const defaultPhoto = userData.gender === "male" 
                ? "images/icons/basic/profile-male.svg" 
                : "images/icons/basic/profile-female.svg";
            photoElement.style.backgroundImage = `url('${defaultPhoto}')`;
            photoElement.classList.add('default-photo');
        }
    }
    
    // Загружаем текстовые данные
    if (fullNameElement) fullNameElement.textContent = userData.fullName;
    if (phoneElement) phoneElement.textContent = userData.phone;
    if (emailElement) emailElement.textContent = userData.email;
    if (birthDateElement) birthDateElement.textContent = userData.birthDate;
}

// Загружаем при старте
document.addEventListener('DOMContentLoaded', loadUserData);