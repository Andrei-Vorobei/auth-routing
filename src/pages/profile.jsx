import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
  const navigate = useNavigate();

  const [isLoading] = useState(false);

  const handleClick = () => {
    navigate('/');
  };

  const handleLogout = () => {};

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
