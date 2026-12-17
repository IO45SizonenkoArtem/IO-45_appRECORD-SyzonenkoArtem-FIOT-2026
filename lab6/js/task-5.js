// ЗАВДАННЯ 5. Додайте слухач кліку на window і визначте, чи клікнув
// користувач у div з id="place". Якщо користувач клікнув на зеленому
// прямокутнику — у консолі виведе true, у протилежному випадку — false.

const place = document.querySelector('#place');
const placeResult = document.querySelector('#place-result');

window.addEventListener('click', (event) => {
  // event.target — елемент, на якому стався клік;
  // contains() повертає true і для самого #place, і для його нащадків
  const isInside = place.contains(event.target);
  console.log(isInside);
  placeResult.textContent = `Клік у #place: ${isInside}`;
});
