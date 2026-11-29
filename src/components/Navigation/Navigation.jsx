import PropTypes from 'prop-types';
import { Link, NavLink } from 'react-router-dom';
import { UserMenu } from '../UserMenu/UserMenu';
import styles from './Navigation.module.css';

export const Navigation = ({
  email,
  error,
  isLoggedIn,
  isLoggingOut,
  onLogout,
}) => (
  <header className={styles.header}>
    <Link className={styles.brand} to="/">
      <span className={styles.brandIcon} aria-hidden="true">
        ✳
      </span>
      Контакти
    </Link>
    <nav className={styles.nav} aria-label="Головна навігація">
      {isLoggedIn ? (
        <>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            to="/contacts"
          >
            Мої контакти
          </NavLink>
          <UserMenu
            email={email}
            error={error}
            isLoading={isLoggingOut}
            onLogout={onLogout}
          />
        </>
      ) : (
        <>
          <NavLink
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            to="/login"
          >
            Увійти
          </NavLink>
          <NavLink className={styles.registerLink} to="/register">
            Створити акаунт
          </NavLink>
        </>
      )}
    </nav>
  </header>
);

Navigation.propTypes = {
  email: PropTypes.string,
  error: PropTypes.string,
  isLoggedIn: PropTypes.bool.isRequired,
  isLoggingOut: PropTypes.bool.isRequired,
  onLogout: PropTypes.func.isRequired,
};

Navigation.defaultProps = {
  email: '',
  error: null,
};
