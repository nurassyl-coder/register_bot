let tg = window.Telegram.WebApp;

const form = document.getElementById('checkoutForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const checkOutBtn = document.getElementById('checkoutBtn');

tg.expand();

checkOutBtn.addEventListener('click', () => {
    const name = nameInput.value;
    const email = emailInput.value;
    const phone = phoneInput.value;

    if (name.length < 5) {
        document.getElementById('nameError').textContent = 'Имя должно быть больше 5 символов';
    }
    if (email.length < 5) {
        document.getElementById('emailError').textContent = 'Email должен быть больше 5 символов';
    }
    if (phone.length < 5) {
        document.getElementById('phoneError').textContent = 'Телефон должен быть больше 5 символов';
    }
    if (name.length >= 5 && email.length >= 5 && phone.length >= 5) {
        document.getElementById('nameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('phoneError').textContent = '';
    }

    let data = {
        user: name,
        email: email,
        phone: phone,
    }

    tg.sendData(JSON.stringify(data));

});

