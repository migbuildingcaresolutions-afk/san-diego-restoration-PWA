// src/main.jsx (UPDATE)

import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from './router.jsx';
import './index.css';

// IMPORT the provider component
import { JobDataProvider } from './api/JobDataContext.jsx'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* WRAP the entire application with the data provider */}
    <JobDataProvider> 
      <RouterProvider router={router} />
    </JobDataProvider>
  </React.StrictMode>,
);
