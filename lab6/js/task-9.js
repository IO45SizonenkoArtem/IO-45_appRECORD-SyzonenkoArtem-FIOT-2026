// ЗАВДАННЯ 9. Скрипт змінює колір фону елемента <body> через інлайн-стиль
// по кліку на button.change-color і записує це значення кольору
// текстовим вмістом у span.color.

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeColorButton = document.querySelector('.change-color');
const colorText = document.querySelector('.color');

changeColorButton.addEventListener('click', () => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  colorText.textContent = color;
});
