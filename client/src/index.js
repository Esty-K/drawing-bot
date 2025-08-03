import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

<link rel="stylesheet" href="https://unpkg.com/primereact/resources/themes/saga-green/theme.css" />

<link rel="stylesheet" href="https://unpkg.com/primereact/resources/primereact.min.css" />


<link rel="stylesheet" href="https://unpkg.com/primeicons/primeicons.css" />


<link rel="stylesheet" href="https://unpkg.com/primeflex@3.3.1/primeflex.min.css" />
  <BrowserRouter>

    <App />
      </BrowserRouter>

  </React.StrictMode>
);
