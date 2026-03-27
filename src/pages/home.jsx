import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!Cookies.get('accessToken')) {
      navigate('/login');
    }
  }, []);

  const onClick = () => {
    navigate('/profile');
  };

  return (
    <>
      <h1>Главная</h1>
      <button className="primary" onClick={onClick}>
        Личный кабинет
      </button>
    </>
  );
};
