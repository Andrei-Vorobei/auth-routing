import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { useFormWithValidation } from '@hooks/use-form-with-validation';
import { Input } from '@ui/input/input.jsx';
import { api } from '@utils/api';

export const Register = () => {
  const inputRef = useRef(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const { values, handleChange, errors, isValid } = useFormWithValidation({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    async function register() {
      try {
        setIsLoading(true);
        const response = await api.register(values);
        setResponse(response);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    register();
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      <h3>Регистрация</h3>
      <Input
        inputRef={inputRef}
        type="text"
        name="name"
        id="name"
        placeholder="Имя"
        value={values.name || ''}
        error={errors.name}
        onChange={handleChange}
        aria-invalid={!!errors.email}
      />
      <Input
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
        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>
      {error && <span className="error">{`Ошибка: ${error}`}</span>}
      {response && <span className="success">Вы успешно зарегистрировались!</span>}
      <span>
        Уже есть аккаунт?&nbsp;
        <Link to={'/login'}>Войти</Link>
      </span>
    </form>
  );
};
