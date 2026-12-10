import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import NavbarComponent from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Todo from './components/Todo';
import Cards from './components/cards/Cards';
import Counter from './components/Counter';
import ToggleTheme from './components/ToggleTheme';
import Users from './components/users/Users';

function Layout() {
  return (
    <div>
      <NavbarComponent />
      <Outlet />
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/todo", element: <Todo /> },
      { path: "/cards", element: <Cards /> },
      { path: "/counter", element: <Counter /> },
      { path: "/toggletheme", element: <ToggleTheme /> },
      { path: "/users", element: <Users /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
