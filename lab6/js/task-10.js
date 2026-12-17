// ЗАВДАННЯ 10. Створення й очищення колекції елементів.
// Користувач вводить у input кількість елементів (від 1 до 100) і натискає
// Create: старі елементи видаляються, рендериться нова колекція, інпут
// очищається. Destroy видаляє всі елементи.
// Перший <div> має розмір 30×30px, кожен наступний на 10px більший.
// Кожен елемент має випадковий колір фону.

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const amountInput = document.querySelector('#controls input');
const createButton = document.querySelector('[data-create]');
const destroyButton = document.querySelector('[data-destroy]');
const boxes = document.querySelector('#boxes');
const message = document.querySelector('#boxes-message');

function createBoxes(amount) {
  const elements = [];
  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement('div');
    const size = 30 + i * 10;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();
    elements.push(box);
  }
  // replaceChildren прибирає стару колекцію і додає нову за одну операцію
  boxes.replaceChildren(...elements);
}

function destroyBoxes() {
  boxes.innerHTML = '';
}

createButton.addEventListener('click', () => {
  const amount = Number(amountInput.value);

  if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
    message.textContent = 'Введіть ціле число від 1 до 100';
    return;
  }

  message.textContent = '';
  createBoxes(amount);
  amountInput.value = '';
});

destroyButton.addEventListener('click', destroyBoxes);
