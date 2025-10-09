import { defaultOptions, host } from '@utils/constants.js';

// Кастомная ошибка для ошибок с сервера
class ServerError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'ServerError';
    this.statusCode = statusCode;
  }
}

// Функция проверки ответа от сервера
export async function checkResponse(response) {
  const res = await response.json();

  if (response.ok) {
    return res;
  }

  throw new ServerError(res.message, res.status);
}

// Функция отправки запроса без обновления токена
export async function request(endpoint, options) {
  const response = await fetch(`${host}/api/${endpoint}`, {
    ...defaultOptions,
    ...options,
  });

  return await checkResponse(response);
}
