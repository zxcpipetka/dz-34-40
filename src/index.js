import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { App } from 'components/App/App';
import { store } from './redux/store';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter
        basename={process.env.PUBLIC_URL}
        future={{ v7_startTransition: true }}
      >
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
