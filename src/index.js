import React from 'react';
import ReactDOM from 'react-dom/client';
import  Header  from './header.js';
import './index.css';
import App from './App';
import Crousel from './crousel.js';
import reportWebVitals from './reportWebVitals';
import { MyContextProvider } from './usecontext.js';
import Todos from './todo.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <MyContextProvider>
     <Todos/>
  </MyContextProvider>
 
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
