import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../AuthForm/AuthForm';
import {
  register,
  selectAuthError,
  selectAuthIsLoading,
} from '../../redux/authSlice';
import styles from './RegisterPage.module.css';

export const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(selectAuthError);
  const isLoading = useSelector(selectAuthIsLoading);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = await dispatch(
      register({
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        password: form.elements.password.value,
      })
    );

    if (register.fulfilled.match(result)) {
      navigate('/contacts', { replace: true });
    }
  };

  return (
    <div className={styles.page}>
      <AuthForm
        error={error}
        isLoading={isLoading}
        mode="register"
        onSubmit={handleSubmit}
      />
    </div>
  );
};

RegisterPage.propTypes = {};
