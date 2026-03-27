import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Route, Routes } from 'react-router-dom';

import { ProtectedRoute } from '@components/protected-route/protected-route.jsx';
import { Home, Login, Profile, Register } from '@pages/';
import { checkUserAuth } from '@services/user/actions.js';
import { isTokenExists } from '@utils/tokens.js';

export const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (isTokenExists()) {
      dispatch(checkUserAuth());
    }
  }, [dispatch]);

  return (
    <main className="card">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/login"
          element={<ProtectedRoute onlyUnAuth component={<Login />} />}
        />
        <Route path="/profile" element={<ProtectedRoute component={<Profile />} />} />
      </Routes>
    </main>
  );
};
