// ЗАВДАННЯ 3. Кнопка "Приховати" ховає текст, виводячи зірочки замість
// введеної інформації, і змінює назву на "Розкрити". При повторному
// натисканні текст знову стає доступним і кнопка набуває початкового вигляду.

const secretInput = document.querySelector('#secret-input');
const toggleButton = document.querySelector('#secret-toggle');

toggleButton.addEventListener('click', () => {
  const isHidden = secretInput.type === 'password';

  // type="password" показує крапки/зірочки замість символів
  secretInput.type = isHidden ? 'text' : 'password';
  toggleButton.textContent = isHidden ? 'Приховати' : 'Розкрити';
});
