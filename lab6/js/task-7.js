// ЗАВДАННЯ 7. Скрипт:
// 1. Порахує і виведе в консоль кількість категорій в ul#categories,
//    тобто елементів li.item.
// 2. Для кожного елемента li.item знайде і виведе в консоль текст
//    заголовку (тегу <h2>) і кількість елементів у категорії (усіх <li>,
//    вкладених у нього).
// Використано метод forEach() і властивості навігації по DOM.

const categories = document.querySelectorAll('#categories > li.item');

console.log(`Number of categories: ${categories.length}`);

categories.forEach((category) => {
  const title = category.firstElementChild.textContent;        // <h2>
  const count = category.lastElementChild.children.length;     // <li> всередині вкладеного <ul>

  console.log(`Category: ${title}`);
  console.log(`Elements: ${count}`);
});
