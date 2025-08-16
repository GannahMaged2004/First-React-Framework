import React from 'react';
import { FaStar } from 'react-icons/fa';

export default function AboutPage() {
  return (
    <section className="bg-main h-screen flex justify-center items-center text-white">
      <div className="flex flex-col items-center gap-4">

        <h1 className="uppercase font-bold text-[40px] my-10">
          About Component
        </h1>

        <div className="flex items-center gap-5">
          <div className="bg-white h-[4px] w-[80px]"></div>
          <FaStar className="text-white" size={20} />
          <div className="bg-white h-[4px] w-[80px]"></div>
        </div>

        <div className="max-w-5xl flex gap-10 text-center space-y-6 text-lg">
          <p >
            Freelancer is a free bootstrap theme created by Route. The download includes
            the complete source files including HTML, CSS, and JavaScript as well as
            optional SASS stylesheets for easy customization.
          </p>
          <p>
            Freelancer is a free bootstrap theme created by Route. The download includes
            the complete source files including HTML, CSS, and JavaScript as well as
            optional SASS stylesheets for easy customization.
          </p>
        </div>

      </div>
    </section>
  );
}
