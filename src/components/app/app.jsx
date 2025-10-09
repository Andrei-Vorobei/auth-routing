import { Route, Routes } from 'react-router-dom';

import { Home, Login, Profile, Register } from '@pages/';

export const App = () => {
  return (
    <main className="card">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </main>
  );
};
