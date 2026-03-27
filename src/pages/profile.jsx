// import Cookies from 'js-cookie';
// import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { logout } from '@services/user/actions.js';
import { selectIsLoading } from '@services/user/slice.js';

export const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);

  // useEffect(() => {
  //   if (!Cookies.get('accessToken')) {
  //     navigate('/login');
  //   }
  // }, []);

  const handleClick = () => {
    navigate('/');
  };

  const handleLogout = () => {
    dispatch(logout());
    // navigate('/login');
  };

  return (
    <>
      <h1>Личный кабинет</h1>
      <button className="primary" onClick={handleClick}>
        На главную
      </button>
      <button className="cancel" onClick={handleLogout}>
        {isLoading ? 'Выход...' : 'Выйти'}
      </button>
    </>
  );
};
