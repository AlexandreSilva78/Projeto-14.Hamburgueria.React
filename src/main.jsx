import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from 'styled-components';
import { Elements } from '@stripe/react-stripe-js';

import AppProvider from './hooks/index.jsx';
import { Router } from './routes/index.jsx';

import { Login } from './containers/Login';
import GlobalStyles from './styles/globalStyles.js';
import stripePromise from './config/stripeConfig.js';
import { standardTheme } from './styles/themes/standard.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={standardTheme}>
      <GlobalStyles />
      <AppProvider>
        <Elements stripe={stripePromise}>
          <HashRouter>
            <Router />
          </HashRouter>
        </Elements>
        <ToastContainer autoClose={2000} theme="colored" />
      </AppProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
