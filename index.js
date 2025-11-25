"use strict";
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';
// Функция для получения данных с сервера
// const getData = async (url: string): Promise<Comments> => {
//   try {
//     const response = await fetch(url);
//     // Проверяем, что запрос успешный
//     if (!response.ok) {
//       throw new Error(`Ошибка при получении данных: ${response.statusText}`);
//     }
//     // Парсим JSON
//     const data = await response.json();
//     // Проверяем, что данные имеют правильный тип
//     if (!Array.isArray(data)) {
//       throw new Error('Полученные данные не являются массивом');
//     }
//     return data;
//   } catch (error) {
//     console.error('Произошла ошибка:', error);
//     throw error;
//   }
// };
const getData = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Ошибка при получении данных: ${response.statusText}`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Полученные данные не являются массивом');
    }
    return data;
};
// getData(COMMENTS_URL)
//   .then(data => {
//     // Форматируем и выводим данные в консоль
//     data.forEach(comment => {
//       console.log(`ID: ${comment.id}, Email: ${comment.email}`);
//     });
//   })
//   .catch(error => {
//     console.error('Ошибка при обработке данных:', error);
//   });
getData(COMMENTS_URL)
    .then((data) => {
    data.forEach((comment) => {
        console.log(`ID: ${comment.id}, Email: ${comment.email}`);
    });
}).catch((error) => {
    console.error('Ошибка при обработке данных:', error);
});
/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */ 
