import React from 'react'
import boy from '../images/boy.svg'
import { FaStar } from 'react-icons/fa';

export default function HomePage() {
  return (
    <section className=" bg-main h-screen flex justify-center items-center text-white"> 
    <div className='flex flex-col items-center gap-4 '>
        <div className='w-2xs mx-auto'>
            <img src = {boy} alt="boy image " className='w-full'/>

        </div>

        <h1 className='uppercase font-bold text-[40px] my-10'>
            Start Framework
        </h1>
        <div className='flex items-center gap-5'>
        <div className=' bg-white h-[4px] w-[80px]'></div>
        <FaStar className='text-white' size={20}/>
        <div className='bg-white h-[4px] w-[80px]'></div>

        </div>
        <p> Graphic Artist - Web Designer - Illustrator</p>





    </div>

 
    </section>
  )
};
