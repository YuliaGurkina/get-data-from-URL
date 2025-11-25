const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';

interface Comment {
  id: number;
  email: string;
}
type Comments = Comment[];
type ErrorType = Error | unknown;

const getData = async (url: string): Promise<Comments>  => {
    const response = await fetch(url);
  
    if (!response.ok) {
        throw new Error(`Ошибка при получении данных: ${response.statusText}`);
    }
    
    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Полученные данные не являются массивом');
    }
    return data;
}

getData(COMMENTS_URL)
  .then((data: Comments) => {
     data.forEach((comment: Comment) => {
      console.log(`ID: ${comment.id}, Email: ${comment.email}`);
    });
  }).catch((error: ErrorType) => {
    console.error('Ошибка при обработке данных:', error);
  });

/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */