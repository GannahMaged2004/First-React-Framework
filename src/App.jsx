import React from 'react';
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import { HomeStructure } from './structure/HomeStructure.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';

const routes = createBrowserRouter([
  {
    path: "/",
  element: <HomeStructure />,
  children: [

    {index: true, element: <HomePage />}, 
    {path: 'about', element: <AboutPage />},
    {path: 'contact', element: <ContactPage /> },
    {path: 'portfolio', element: <PortfolioPage />},

  ]
}])
export default function App() {
  return (
    <>
    <RouterProvider router={routes} />

    </>
)
};
