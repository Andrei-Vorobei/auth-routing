import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { userSlice } from '@services/user/slice.js';
import { authApi } from '@utils/api.js';

const rootReducer = combineSlices(userSlice, authApi);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware),
});
