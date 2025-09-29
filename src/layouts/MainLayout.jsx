// src/layouts/MainLayout.jsx

import { Outlet } from 'react-router-dom';

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* --- Header (Shared Navigation) --- */}
      <header className="bg-white shadow-md p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-800">
            San Diego Restoration PWA
          </h1>
          <nav>
            <a href="/" className="text-gray-600 hover:text-blue-600 mx-2">Home</a>
            <a href="/admin" className="text-gray-600 hover:text-blue-600 mx-2">Admin</a>
          </nav>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="flex-grow container mx-auto p-4">
        {/* The Outlet renders the current route's page component (e.g., HomePage) */}
        <Outlet />
      </main>

      {/* --- Footer --- */}
      <footer className="bg-blue-800 text-white p-4 mt-auto">
        <div className="container mx-auto text-center">
          &copy; {new Date().getFullYear()} San Diego Restoration PWA
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
