import React from "react";

export const Navbar = () => {
  return (
    <nav className="flex justify-between bg-[#0AB6AB] text-black py-2">
      <div className="logo">
        <span className="flex mx-8 text-xl">
          To. <p className="text-white font-bold">DO</p>
        </span>
      </div>
      <ul className="flex gap-8 mx-9 ">
        <li
          className="relative cursor-pointer font-medium hover:font-bold 
                 after:content-[''] after:block after:absolute after:left-0 after:bottom-0 
                 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 
                 hover:after:w-full"
        >
          Home
        </li>
        <li
          className="relative cursor-pointer font-medium hover:font-bold 
                 after:content-[''] after:block after:absolute after:left-0 after:bottom-0 
                 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 
                 hover:after:w-full"
        >
          Tasks
        </li>
      </ul>
    </nav>
  );
};
