// ЗАВДАННЯ 8. Скрипт управління формою логіна.
// 1. Обробка відправлення форми form.login-form відбувається за подією submit.
// 2. Під час відправлення сторінка не перезавантажується.
// 3. Якщо є незаповнені поля, виводимо alert 'All form fields must be filled in'.
//    Атрибут required не використовуємо, перевірка лише через JS.
// 4. Якщо всі поля заповнені, збираємо значення в об'єкт, де ключ — ім'я
//    інпута, а значення — його вміст без пробілів по краях.
//    Доступ до полів через властивість elements.
// 5. Виводимо об'єкт у консоль і очищаємо форму методом reset.

const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const { email, password } = event.currentTarget.elements;
  const data = {
    email: email.value.trim(),
    password: password.value.trim(),
  };

  if (data.email === '' || data.password === '') {
    alert('All form fields must be filled in');
    return;
  }

  console.log(data);
  event.currentTarget.reset();
});
