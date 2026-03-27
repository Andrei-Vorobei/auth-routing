import { createAsyncThunk } from '@reduxjs/toolkit';

import { api } from '@utils/api.js';
import { isTokenExists } from '@utils/tokens.js';

import { setUser, setIsAuthChecked } from './slice.js';

export const login = createAsyncThunk('user/login', async (formData) => {
  const response = await api.login(formData);
  return response.user;
});

export const getUser = createAsyncThunk('user/getUser', async () => {
  const response = await api.getUser();
  return response.user;
});

export const logout = createAsyncThunk('user/logout', async () => {
  await api.logout();
});

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (isTokenExists()) {
        const response = await api.getUser();
        dispatch(setUser(response.user));
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);
