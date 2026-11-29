import PropTypes from 'prop-types';
import styles from './UserMenu.module.css';

export const UserMenu = ({ email, error, isLoading, onLogout }) => (
  <div className={styles.wrapper}>
    <div className={styles.menu}>
      <span className={styles.email}>{email}</span>
      <button
        className={styles.logout}
        type="button"
        disabled={isLoading}
        onClick={onLogout}
      >
        {isLoading ? 'Вихід…' : 'Вийти'}
      </button>
    </div>
    {error && (
      <span className={styles.error} role="alert">
        {error}
      </span>
    )}
  </div>
);

UserMenu.propTypes = {
  email: PropTypes.string.isRequired,
  error: PropTypes.string,
  isLoading: PropTypes.bool.isRequired,
  onLogout: PropTypes.func.isRequired,
};

UserMenu.defaultProps = {
  error: null,
};
