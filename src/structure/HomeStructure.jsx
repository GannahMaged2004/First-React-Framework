import { Navbar } from 'flowbite-react';
import React from 'react';
import { Outlet } from 'react-router-dom';
import The_Navbar from '../components/Navbar/Navbar.jsx';
import The_Footer from '../components/Footer/Footer.jsx';


export const HomeStructure = () => {
  return (
    <div>


<The_Navbar />


<Outlet />


<The_Footer />


    </div>
  )
}
