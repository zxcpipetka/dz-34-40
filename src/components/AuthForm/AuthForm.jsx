import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import styles from './AuthForm.module.css';

export const AuthForm = ({ mode, error, isLoading, onSubmit }) => {
  const isRegister = mode === 'register';

  return (
    <section className={styles.card}>
      <p className={styles.eyebrow}>КНИГА КОНТАКТІВ</p>
      <h1 className={styles.title}>
        {isRegister ? 'Створіть акаунт' : 'З поверненням'}
      </h1>
      <p className={styles.description}>
        {isRegister
          ? 'Зареєструйтеся, щоб зберігати особисті контакти.'
          : 'Увійдіть до свого акаунта, щоб відкрити контакти.'}
      </p>

      <form className={styles.form} onSubmit={onSubmit}>
        {isRegister && (
          <label className={styles.field}>
            Ім&apos;я
            <input
              autoComplete="name"
              name="name"
              placeholder="Ваше ім’я"
              required
              type="text"
            />
          </label>
        )}
        <label className={styles.field}>
          Електронна пошта
          <input
            autoComplete="email"
            name="email"
            placeholder="name@example.com"
            required
            type="email"
          />
        </label>
        <label className={styles.field}>
          Пароль
          <input
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={6}
            name="password"
            placeholder="Щонайменше 6 символів"
            required
            type="password"
          />
        </label>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button className={styles.submit} disabled={isLoading} type="submit">
          {isLoading
            ? 'Зачекайте…'
            : isRegister
              ? 'Зареєструватися'
              : 'Увійти'}
        </button>
      </form>

      <p className={styles.switch}>
        {isRegister ? 'Вже маєте акаунт?' : 'Ще не маєте акаунта?'}{' '}
        <Link to={isRegister ? '/login' : '/register'}>
          {isRegister ? 'Увійти' : 'Зареєструватися'}
        </Link>
      </p>
    </section>
  );
};

AuthForm.propTypes = {
  mode: PropTypes.oneOf(['login', 'register']).isRequired,
  error: PropTypes.string,
  isLoading: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

AuthForm.defaultProps = {
  error: null,
};
