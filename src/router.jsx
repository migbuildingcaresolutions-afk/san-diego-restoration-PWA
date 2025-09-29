// src/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx'; 
import HomePage from './pages/public/HomePage.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, 
    children: [
      {
        index: true, 
        element: <HomePage />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminDashboard />,
  },
]);

export default router;
