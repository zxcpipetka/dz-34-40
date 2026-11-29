import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../AuthForm/AuthForm';
import {
  login,
  selectAuthError,
  selectAuthIsLoading,
} from '../../redux/authSlice';
import styles from './LoginPage.module.css';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(selectAuthError);
  const isLoading = useSelector(selectAuthIsLoading);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = await dispatch(
      login({
        email: form.elements.email.value.trim(),
        password: form.elements.password.value,
      })
    );

    if (login.fulfilled.match(result)) {
      navigate('/contacts', { replace: true });
    }
  };

  return (
    <div className={styles.page}>
      <AuthForm
        error={error}
        isLoading={isLoading}
        mode="login"
        onSubmit={handleSubmit}
      />
    </div>
  );
};

LoginPage.propTypes = {};
