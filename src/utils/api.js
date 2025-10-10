import { request } from './request.js';

export async function register(formData) {
  return await request('auth/register', { body: JSON.stringify(formData) });
}

export async function login(formData) {
  // Тут должен быть ваш код
}

async function getUser() {
  // Тут должен быть ваш код
}

export async function logout() {
  // Тут должен быть ваш код
}

export const api = {
  getUser,
  login,
  logout,
  register,
};
