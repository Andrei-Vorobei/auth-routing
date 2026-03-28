import { createSlice } from '@reduxjs/toolkit';

import { authApi } from '@utils/api.js';

const initialState = {
  user: null,
  isLoading: false,
  error: null,
  isAuthChecked: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsAuthChecked: (state, action) => {
      state.isAuthChecked = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
  selectors: {
    selectIsAuthChecked: (state) => state.isAuthChecked,
    selectIsLoading: (state) => state.isLoading,
    selectError: (state) => state.error,
    selectUser: (state) => state.user,
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addMatcher(authApi.endpoints.register.matchFulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addMatcher(authApi.endpoints.getUser.matchFulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
        state.user = null;
      });
    // .addCase(login.fulfilled, (state, action) => {
    //   state.isLoading = false;
    //   state.user = action.payload;
    //   state.error = null;
    //   state.isAuthChecked = true;
    // })
    // .addCase(getUser.fulfilled, (state, action) => {
    //   state.isLoading = false;
    //   state.user = action.payload;
    //   state.error = null;
    //   state.isAuthChecked = true;
    // })
    // .addCase(logout.fulfilled, (state) => {
    //   state.isLoading = false;
    //   state.user = null;
    //   state.error = null;
    // })
    // .addMatcher(
    //   (action) => action.type.endsWith('/pending'),
    //   (state) => {
    //     state.isLoading = true;
    //     state.error = null;
    //   }
    // )
    // .addMatcher(
    //   (action) => action.type.endsWith('/rejected'),
    //   (state, action) => {
    //     state.isLoading = false;
    //     state.error = action.error.message;
    //   }
    // );
  },
});

export const { setIsAuthChecked, setUser } = userSlice.actions;
export const { selectIsLoading, selectError, selectUser, selectIsAuthChecked } =
  userSlice.selectors;
