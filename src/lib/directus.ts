import { createDirectus, rest } from '@directus/sdk';

// В реальном проекте эти данные должны быть в .env
const DIRECTUS_URL = 'https://api.campfish.ru'; // Замените на ваш URL
const DIRECTUS_TOKEN = 'your-static-token'; // Опционально

export const directus = createDirectus(DIRECTUS_URL).with(rest());

export const uploadReport = async (data: any) => {
  // Имитация отправки в Directus
  console.log('Sending to Directus:', data);
  
  // В реальности:
  // return await directus.request(createItem('reports', data));
  
  return new Promise((resolve) => setTimeout(resolve, 1500));
};
