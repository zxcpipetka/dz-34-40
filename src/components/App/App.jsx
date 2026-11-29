import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Navigation } from '../Navigation/Navigation';
import { ContactsPage } from '../ContactsPage/ContactsPage';
import { LoginPage } from '../LoginPage/LoginPage';
import { PrivateRoute } from '../PrivateRoute/PrivateRoute';
import { RegisterPage } from '../RegisterPage/RegisterPage';
import {
  logout,
  refreshCurrentUser,
  selectAuthError,
  selectAuthIsLoading,
  selectAuthUser,
  selectIsLoggedIn,
  selectIsRefreshing,
} from '../../redux/authSlice';
import styles from './App.module.css';

export const App = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectAuthUser);
  const authError = useSelector(selectAuthError);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);
  const isLoading = useSelector(selectAuthIsLoading);

  useEffect(() => {
    dispatch(refreshCurrentUser());
  }, [dispatch]);

  const handleLogout = () => dispatch(logout());
  const publicRoute = page => {
    if (isRefreshing) {
      return (
        <p className={styles.routeLoading} role="status">
          Перевіряємо сесію…
        </p>
      );
    }

    return isLoggedIn ? <Navigate to="/contacts" replace /> : page;
  };

  return (
    <div className={styles.app}>
      <Navigation
        email={user?.email || ''}
        error={isLoggedIn ? authError : null}
        isLoggedIn={isLoggedIn}
        isLoggingOut={isLoading}
        onLogout={handleLogout}
      />
      <main className={styles.main}>
        <Routes>
          <Route
            path="/"
            element={
              <Navigate
                to={isLoggedIn ? '/contacts' : '/login'}
                replace
              />
            }
          />
          <Route path="/register" element={publicRoute(<RegisterPage />)} />
          <Route path="/login" element={publicRoute(<LoginPage />)} />
          <Route
            path="/contacts"
            element={
              <PrivateRoute>
                <ContactsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="*"
            element={
              <Navigate
                to={isLoggedIn ? '/contacts' : '/login'}
                replace
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
};

App.propTypes = {};
