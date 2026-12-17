// ЗАВДАННЯ 1. Натискання на кнопку "SHOW ME" має виводити значення
// з поля введення у консолі.

const showButton = document.querySelector('#show-me');
const showInput = document.querySelector('#show-input');

showButton.addEventListener('click', () => {
  console.log(`Значення поля: "${showInput.value}"`);
});
