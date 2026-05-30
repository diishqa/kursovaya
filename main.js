const form = document.getElementById('loginForm');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');
const ID_LOGIN = 'diana';
const ID_PASSWORD = '12345';

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}
function clearMessage() {
    messageDiv.className = 'message';
    messageDiv.textContent = '';
}
form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const login = loginInput.value;
    const password = passwordInput.value;
    
    if (login === ID_LOGIN && password === ID_PASSWORD) {
        window.location.href = 'usp.html';
    }
    else if (login === '') {
        showMessage('✖ Ошибка: Введите логин', 'error');
    }
    else if (password === '') {
        showMessage('✖ Ошибка: Введите пароль', 'error');
    }
    else {
        showMessage('✖ Ошибка: Неверный логин или пароль', 'error');
    }
});
loginInput.addEventListener('input', function() {
    if (messageDiv.classList.contains('error')) {
        clearMessage();
    }
});
passwordInput.addEventListener('input', function() {
    if (messageDiv.classList.contains('error')) {
        clearMessage();
    }
});