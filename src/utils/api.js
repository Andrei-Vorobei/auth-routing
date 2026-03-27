import Cookies from 'js-cookie';

import { request } from './request.js';

export async function register(formData) {
  return await request('auth/register', { body: JSON.stringify(formData) });
}

export async function login(formData) {
  const response = await request('auth/login', { body: JSON.stringify(formData) });

  Cookies.set('accessToken', response.accessToken);
  localStorage.setItem('refreshToken', response.refreshToken);

  return response;
}

async function getUser() {
  // Тут должен быть ваш код
  return await fetchWithRefresh('auth/user', {
    method: 'GET',
    headers: {
      authorization: Cookies.get('accessToken'),
    },
  });
}

export async function logout() {
  const response = await request('auth/logout', {
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  Cookies.remove('accessToken');
  localStorage.removeItem('refreshToken');

  return response;
}

export async function refreshToken() {
  const refreshData = await request('auth/token', {
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  Cookies.set('accessToken', refreshData.accessToken);
  localStorage.setItem('refreshToken', refreshData.refreshToken);

  return refreshData;
}

export async function fetchWithRefresh(endpoint, options) {
  try {
    return await request(endpoint, options);
  } catch (error) {
    if (error.statusCode === 401 || error.statusCode === 403) {
      const refreshData = await refreshToken();

      return request(endpoint, {
        ...options,
        headers: {
          ...options.headers,
          authorization: refreshData.accessToken,
        },
      });
    } else {
      throw error;
    }
  }
}

// eslint-disable-next-line unused-imports/no-unused-vars
export async function baseQueryWithRefresh(args, _api, _extraOptions) {
  const { url, method = 'GET', ...rest } = args;
  const token = Cookies.get('accessToken');

  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.authorization = token;
  }

  const options = {
    method,
    headers,
    ...rest,
  };

  const data = await fetchWithRefresh(url, options);
  return { data };
}

export const api = {
  getUser,
  login,
  logout,
  register,
};
