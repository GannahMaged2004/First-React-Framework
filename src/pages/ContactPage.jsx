import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

export default function ContactPage() {
  const [form, setForm] = useState({
    username: "",
    age: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const inputClass =
    "peer w-full border-b-1 border-gray-300 rounded-md shadow bg-transparent py-2 px-1 text-black placeholder-transparent focus:border-main focus:outline-none";

const labelClass =
  " absolute left-1 -top-5 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-main !peer-placeholder-shown:peer-valid:text-main";


  return (
    <section className="min-h-screen flex justify-center items-center text-secondary">
      <div className="flex flex-col items-center gap-4 w-full max-w-lg">

        <h1 className="uppercase font-bold text-[40px] mt-10">
          Contact Section
        </h1>


        <div className="flex items-center gap-5 mb-8 ">
          <div className="bg-secondary h-[4px] w-[80px]"></div>
          <FaStar className="text-secondary " size={20} />
          <div className="bg-secondary h-[4px] w-[80px]"></div>
        </div>

        <form className="w-full space-y-8 ">

          <div className="relative">
            <input
              id="username"
              name="username"
              type="text"
              placeholder="User Name"
              value={form.username}
              onChange={handleChange}
              className={inputClass}
            />
            <label htmlFor="username" className={labelClass}>
              User Name
            </label>
          </div>


          <div className="relative ">
            <input
              id="age"
              name="age"
              type="number"
              placeholder="User Age"
              value={form.age}
              onChange={handleChange}
              className={inputClass}
            />
            <label htmlFor="age" className={labelClass}  >
              User Age
            </label>
          </div>


          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              placeholder="User Email"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
            <label htmlFor="email" className={labelClass}>
              User Email
            </label>
          </div>

          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              placeholder="User Password"
              value={form.password}
              onChange={handleChange}
              className={inputClass}
            />
            <label htmlFor="password" className={labelClass}>
              User Password
            </label>
          </div>

          <button
            type="submit"
            className="bg-main cursor-pointer hover:bg-main-hover text-white px-6 py-2 rounded transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}
