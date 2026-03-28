import { useLayoutEffect, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { useFormWithValidation } from '@hooks/use-form-with-validation';
// import { login } from '@services/user/actions.js';
// import { selectError, selectIsLoading } from '@services/user/slice.js';
import { Input } from '@ui/input/input.jsx';
import { useLoginMutation } from '@utils/api.js';

export const Login = () => {
  const inputRef = useRef(null);
  // const dispatch = useDispatch();
  // const isLoading = useSelector(selectIsLoading);
  // const error = useSelector(selectError);
  // const navigate = useNavigate();

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  const [login, { isLoading, error }] = useLoginMutation();

  const { values, handleChange, errors, isValid } = useFormWithValidation({
    email: '',
    password: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    login(values);
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <h3>Вход</h3>
      <Input
        inputRef={inputRef}
        type="email"
        name="email"
        id="email"
        placeholder="Email"
        value={values.email || ''}
        error={errors.email}
        onChange={handleChange}
        aria-invalid={!!errors.email}
      />
      <Input
        type="password"
        name="password"
        id="password"
        placeholder="Пароль"
        value={values.password || ''}
        error={errors.password}
        onChange={handleChange}
        aria-invalid={!!errors.password}
      />
      <button type="submit" disabled={isLoading || !isValid}>
        {isLoading ? 'Вход...' : 'Войти'}
      </button>
      {error && <span className="error">{`Ошибка: ${error}`}</span>}
      <span>
        Вы - новый пользователь?
        <Link to={'/register'}>Зарегистрироваться</Link>
      </span>
    </form>
  );
};
