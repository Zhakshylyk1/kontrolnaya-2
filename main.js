// ЗАДАНИЕ 1. Функции
// 1.1 Стрелочные функции
const multiplyArrow = (a, b) => a * b;
const isEven = (number) => number % 2 === 0;

console.log('=== 1.1 Стрелочные функции ===');
console.log('multiplyArrow(4, 5):', multiplyArrow(4, 5)); // 20
console.log('isEven(7):', isEven(7)); // false
console.log('isEven(10):', isEven(10)); // true

// 1.2 Функции
console.log('\n=== 1.2 Функции ===');

// countVowels - считает гласные буквы
function countVowels(str) {
    const vowels = 'aeiouаеёиоуыэюяAEIOUАЕЁИОУЫЭЮЯ';
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) count++;
    }
    return count;
}
console.log('countVowels("Hello world"):', countVowels('Hello world')); // 3
console.log('countVowels("JavaScript"):', countVowels('JavaScript')); // 3
console.log('countVowels("Привет"):', countVowels('Привет')); // 2

// reverseString - переворачивает строку
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log('reverseString("hello"):', reverseString('hello')); // olleh
console.log('reverseString("JavaScript"):', reverseString('JavaScript')); // tpircSavaJ

// factorial - вычисляет факториал через цикл
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log('factorial(5):', factorial(5)); // 120
console.log('factorial(0):', factorial(0)); // 1

// sumTo - сумма чисел от 1 до n
function sumTo(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log('sumTo(5):', sumTo(5)); // 15
console.log('sumTo(10):', sumTo(10)); // 55

// createProduct - создаёт объект товара
function createProduct(name, price) {
    return { name, price, currency: 'сом' };
}
console.log('createProduct("Телефон", 25000):', createProduct('Телефон', 25000));

// ЗАДАНИЕ 2. Методы перебора массивов

const products = [
    { name: 'Ноутбук', price: 45000, inStock: true },
    { name: 'Мышь', price: 800, inStock: false },
    { name: 'Клавиатура', price: 2500, inStock: true },
    { name: 'Монитор', price: 15000, inStock: true },
    { name: 'Наушники', price: 3200, inStock: false }
];

console.log('\n=== 2. Работа с массивом products ===');

// 1. Массив названий всех товаров
console.log('1. Названия товаров:', products.map(p => p.name));

// 2. Товары в наличии
console.log('2. Товары в наличии:', products.filter(p => p.inStock));

// 3. Первый товар дороже 10000
console.log('3. Первый товар дороже 10000:', products.find(p => p.price > 10000));

// 4. Суммарная стоимость всех товаров
console.log('4. Общая стоимость:', products.reduce((sum, p) => sum + p.price, 0));

// 5. Есть ли товар дешевле 1000
console.log('5. Есть товар дешевле 1000:', products.some(p => p.price < 1000));

// 6. Массив с названием и ценой (без inStock)
console.log('6. Название + цена:', products.map(p => ({ name: p.name, price: p.price })));

// 7. Все ли товары дороже 500
console.log('7. Все товары дороже 500:', products.every(p => p.price > 500));

// 8. Индекс товара "Монитор"
console.log('8. Индекс "Монитор":', products.findIndex(p => p.name === 'Монитор'));

// 9. Сортировка по цене по возрастанию
console.log('9. Сортировка по цене:', [...products].sort((a, b) => a.price - b.price));

// 10. Количество товаров в наличии
console.log('10. Количество в наличии:', products.filter(p => p.inStock).length);

// 11. Массив строк "Ноутбук — 45000 сом"
console.log('11. Строки с ценой:', products.map(p => `${p.name} — ${p.price} сом`));

// 12. Самый дорогой товар
console.log('12. Самый дорогой:', products.reduce((max, p) => p.price > max.price ? p : max));

// 13. Суммарная стоимость товаров в наличии
console.log('13. Стоимость товаров в наличии:', 
    products.filter(p => p.inStock).reduce((sum, p) => sum + p.price, 0));

// 14. Цена уменьшена на 10%
console.log('14. Цена -10%:', products.map(p => ({ ...p, price: p.price * 0.9 })));

// 15. Есть ли товар "Клавиатура"
console.log('15. Есть "Клавиатура":', products.some(p => p.name === 'Клавиатура'));

// Работа с массивом students

const students = [
    { name: 'Айгуль', grade: 85, active: true },
    { name: 'Бек', grade: 42, active: false },
    { name: 'Дана', grade: 91, active: true },
    { name: 'Эрлан', grade: 67, active: true },
    { name: 'Мария', grade: 38, active: false }
];

console.log('\n=== Работа с массивом students ===');

console.log('1. Имена студентов:', students.map(s => s.name));
console.log('2. Студенты с оценкой > 60:', students.filter(s => s.grade > 60));
console.log('3. Первый студент с оценкой < 50:', students.find(s => s.grade < 50));
console.log('4. Средняя оценка:', students.reduce((sum, s) => sum + s.grade, 0) / students.length);
console.log('5. Есть неактивный студент:', students.some(s => !s.active));
console.log('6. Все студенты набрали > 30:', students.every(s => s.grade > 30));
console.log('7. Строки "Айгуль: 85 баллов":', students.map(s => `${s.name}: ${s.grade} баллов`));
console.log('8. Количество активных:', students.filter(s => s.active).length);
console.log('9. Студент с самой высокой оценкой:', 
    students.reduce((max, s) => s.grade > max.grade ? s : max));
console.log('10. Имена активных студентов:', 
    students.filter(s => s.active).map(s => s.name));

// ЗАДАНИЕ 3. Деструктуризация, spread, rest 

console.log('\n=== 3. Деструктуризация, spread, rest ===');

// 3.1 Деструктуризация
const user = {
    id: 1,
    username: 'coder_01',
    address: { city: 'Бишкек', street: 'Чуй 120' }
};

const { username, address: { city }, country = 'Кыргызстан' } = user;
console.log('3.1 Деструктуризация:');
console.log('username:', username);
console.log('city:', city);
console.log('country (по умолчанию):', country);

// 3.2 Spread и rest

// rest - среднее арифметическое
function average(...numbers) {
    if (numbers.length === 0) return 0;
    return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
console.log('average(10, 20, 30):', average(10, 20, 30)); // 20
console.log('average(5, 15, 25, 35):', average(5, 15, 25, 35)); // 20

// spread - объединение массивов
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [0, ...arr1, ...arr2];
console.log('Объединённый массив:', merged);

// spread - копия объекта
const userCopy = { ...user, username: 'new_coder' };
console.log('Оригинал user.username:', user.username);
console.log('Копия userCopy.username:', userCopy.username);

// ЗАДАНИЕ 4. JSON, LocalStorage, SessionStorage

console.log('\n=== 4. JSON, LocalStorage, SessionStorage ===');

// 4.1 JSON
const settings = { theme: 'dark', fontSize: 16, notifications: true };

const jsonString = JSON.stringify(settings);
console.log('JSON строка:', jsonString);

const parsedSettings = JSON.parse(jsonString);
console.log('Парсинг обратно, theme:', parsedSettings.theme);

// 4.2 LocalStorage
try {
    localStorage.setItem('settings', JSON.stringify(settings));
    console.log('Объект сохранён в localStorage');

    const stored = localStorage.getItem('settings');
    if (stored) {
        const parsed = JSON.parse(stored);
        console.log('Из localStorage, fontSize:', parsed.fontSize);
    }
} catch (e) {
    console.log('Ошибка localStorage (возможно, среда не поддерживает):', e.message);
}

console.log('\n=== Проверка сохранения в localStorage ===');
console.log('Ключ "settings" в localStorage:', localStorage.getItem('settings'));